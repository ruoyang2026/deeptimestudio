#!/usr/bin/env python3
"""PBDB build-time enrichment for the Deep Time Studio fossil-ID hub.

Repo layout: lives in scripts/id-hub/, reads data/<group>/species.json
(trilobites/ammonites/brachiopods), matches each species
against the Paleobiology Database taxa API, fetches global occurrences for
matched taxa, and writes:
  pbdb-enrichment.json, country-index.json, manual-review.json, pbdb-stats.md
plus a resumable checkpoint (pbdb-checkpoint.json) after every 100 species
and at the end of each group.

Stdlib only. Global rate limit max 5 req/s (shared token bucket across
4 worker threads), 25s timeout, up to 3 retries with backoff on 429/5xx/timeout.
"""
import json
import os
import re
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from collections import Counter
from concurrent.futures import ThreadPoolExecutor

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PBDB = "https://paleobiodb.org/data1.2"
UA = {"User-Agent": "DeepTimeStudio-PBDB-enrichment/1.0 (research; contact via deep-time-studio.com)"}
GROUPS = ["trilobites", "ammonites", "brachiopods"]
WORKERS = 4
MIN_INTERVAL = 0.2  # max 5 requests/second globally

CLEAN_RE = re.compile(
    r"\bgen\. et sp\. nov\.|\bsp\. nov\.|\bcf\.|\baff\.|\bsp\.",
    re.IGNORECASE,
)


def clean_name(scientific_name):
    """Return (cleaned, genus_only_flag)."""
    name = (scientific_name or "").strip()
    name = name.replace("?", "")
    name = CLEAN_RE.sub(" ", name)
    name = re.sub(r"\s+", " ", name).strip()
    tokens = name.split(" ")
    if len(tokens) < 2:
        return name, True
    return name, False


class RateLimiter:
    """Enforces a minimum interval between request starts, across threads."""

    def __init__(self, min_interval):
        self.lock = threading.Lock()
        self.next_time = 0.0
        self.min_interval = min_interval

    def wait(self):
        with self.lock:
            now = time.monotonic()
            delay = self.next_time - now
            if delay > 0:
                time.sleep(delay)
                now = time.monotonic()
            self.next_time = now + self.min_interval


class PBDBClient:
    def __init__(self):
        self.calls = 0
        self.retries = 0
        self.errors = []
        self._lock = threading.Lock()
        self._limiter = RateLimiter(MIN_INTERVAL)

    def get_json(self, path, params):
        url = PBDB + path + "?" + urllib.parse.urlencode(params)
        last_err = None
        for attempt in range(4):  # initial + 3 retries
            self._limiter.wait()
            try:
                req = urllib.request.Request(url, headers=UA)
                with urllib.request.urlopen(req, timeout=25) as resp:
                    with self._lock:
                        self.calls += 1
                    return json.load(resp)
            except urllib.error.HTTPError as e:
                with self._lock:
                    self.calls += 1
                last_err = f"HTTP {e.code} {url}"
                retryable = e.code in (429, 500, 502, 503, 504)
                if not retryable or attempt == 3:
                    break
                with self._lock:
                    self.retries += 1
                time.sleep(2 ** attempt)
            except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as e:
                last_err = f"{type(e).__name__}: {e} {url}"
                if attempt == 3:
                    break
                with self._lock:
                    self.retries += 1
                time.sleep(2 ** attempt)
        with self._lock:
            self.errors.append(last_err or f"unknown error {url}")
        return None


def pick_match(cleaned, records):
    """Return (match_type, record, reason).

    match_type: 'exact' | 'accepted' | 'ambiguous' | 'none'
    """
    low = cleaned.lower()
    cands = []
    for r in records or []:
        nam = (r.get("nam") or "").strip()
        acn = (r.get("acn") or "").strip()
        if nam.lower() == low or (acn and acn.lower() == low):
            cands.append(r)
    if not cands:
        return "none", None, "no PBDB taxon match"
    # Prefer species rank, then valid flag, then direct nam equality.
    def tier(r):
        return (
            1 if r.get("rnk") == 3 else 0,
            1 if (r.get("flg") or "") == "V" else 0,
            1 if (r.get("nam") or "").strip().lower() == low else 0,
        )
    best_tier = max(tier(r) for r in cands)
    best = [r for r in cands if tier(r) == best_tier]
    accs = {(r.get("acc") or r.get("oid")) for r in best}
    if len(accs) > 1:
        names = sorted({(r.get("acn") or r.get("nam") or "?") for r in best})
        return "ambiguous", None, "ambiguous: " + "; ".join(names)
    rec = best[0]
    nam = (rec.get("nam") or "").strip()
    acn = (rec.get("acn") or "").strip()
    if nam.lower() == low and acn.lower() == low:
        return "exact", rec, ""
    if nam.lower() == low and (not acn or acn.lower() != low):
        # Name matches but accepted name differs -> synonym/recombination.
        return "accepted", rec, ""
    # Only acn matches (record is a synonym of the cleaned accepted name).
    return "accepted", rec, ""


def fetch_occurrences(client, taxon_id):
    """Fetch up to 2000 occurrence records (500/page). Returns list or None on error."""
    out = []
    offset = 0
    while len(out) < 2000:
        data = client.get_json(
            "/occs/list.json",
            {"taxon_id": taxon_id, "show": "loc,strat", "limit": 500, "offset": offset},
        )
        if data is None:
            return None  # error already logged in client.errors
        recs = data.get("records", [])
        out.extend(recs)
        if len(recs) < 500:
            break
        offset += 500
    return out[:2000]


def aggregate(records):
    countries = {}
    formations = Counter()
    eags, lags = [], []
    oei = Counter()
    for r in records:
        cc2 = r.get("cc2")
        if cc2:
            entry = countries.setdefault(cc2, {"count": 0, "states": set()})
            entry["count"] += 1
            stp = r.get("stp")
            if stp:
                entry["states"].add(stp)
        sfm = r.get("sfm")
        if sfm:
            formations[sfm] += 1
        try:
            if r.get("eag") is not None:
                eags.append(float(r["eag"]))
        except (TypeError, ValueError):
            pass
        try:
            if r.get("lag") is not None:
                lags.append(float(r["lag"]))
        except (TypeError, ValueError):
            pass
        o = r.get("oei")
        if o:
            oei[o] += 1
    countries_out = {
        cc: {"count": v["count"], "states": sorted(v["states"])}
        for cc, v in sorted(countries.items())
    }
    return {
        "countries": countries_out,
        "formations": [f for f, _ in formations.most_common(10)],
        "age_max_ma": max(eags) if eags else None,
        "age_min_ma": min(lags) if lags else None,
        "age_label": oei.most_common(1)[0][0] if oei else None,
    }


def process_species(client, group, sp):
    slug = sp.get("slug") or ""
    key = f"{group}:{slug}"
    name_raw = sp.get("scientific_name") or ""
    cleaned, genus_only = clean_name(name_raw)
    entry = {
        "group": group,
        "slug": slug,
        "name": name_raw,
        "match": None,
        "pbdb_taxon_id": None,
        "accepted_name": None,
        "noc": 0,
        "occ_count": 0,
        "countries": {},
        "formations": [],
        "age_min_ma": None,
        "age_max_ma": None,
        "age_label": None,
    }
    if genus_only:
        entry["match"] = "genus_only"
        entry["_reason"] = "genus only"
        return key, entry
    data = client.get_json("/taxa/list.json", {"match_name": cleaned, "limit": 10})
    if data is None:
        entry["match"] = "none"
        entry["_reason"] = "taxa API error (see stats errors)"
        return key, entry
    mtype, rec, reason = pick_match(cleaned, data.get("records", []))
    entry["match"] = mtype
    if mtype in ("exact", "accepted") and rec is not None:
        taxon_id = rec.get("acc") or rec.get("oid")
        entry["pbdb_taxon_id"] = taxon_id
        entry["accepted_name"] = rec.get("acn") or rec.get("nam")
        try:
            entry["noc"] = int(rec.get("noc") or 0)
        except (TypeError, ValueError):
            entry["noc"] = 0
        occs = fetch_occurrences(client, taxon_id)
        if occs is None:
            entry["occ_error"] = True
            entry["occ_count"] = 0
        else:
            entry["occ_count"] = len(occs)
            entry.update(aggregate(occs))
    elif mtype in ("none", "ambiguous"):
        entry["_reason"] = reason
    return key, entry


def save_checkpoint(results, processed, client):
    tmp = os.path.join(BASE_DIR, "pbdb-checkpoint.json.tmp")
    final = os.path.join(BASE_DIR, "pbdb-checkpoint.json")
    with client._lock:
        payload = {
            "results": results,
            "processed": processed,
            "saved_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            "api_calls": client.calls,
            "retries": client.retries,
            "errors": list(client.errors),
        }
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False)
    os.replace(tmp, final)


def main():
    t0 = time.time()
    client = PBDBClient()
    ckpt_path = os.path.join(BASE_DIR, "pbdb-checkpoint.json")
    results = {}
    if os.path.exists(ckpt_path):
        with open(ckpt_path, encoding="utf-8") as f:
            ck = json.load(f)
        results = ck.get("results", {})
        client.calls = ck.get("api_calls", 0)
        client.retries = ck.get("retries", 0)
        client.errors = ck.get("errors", [])
        print(f"Resuming from checkpoint: {len(results)} species already done.", flush=True)

    work = []  # (group, species dict)
    for g in GROUPS:
        path = os.path.join(BASE_DIR, "..", "..", "data", g, "species.json")
        with open(path, encoding="utf-8") as f:
            data = json.load(f)
        for sp in data["species"]:
            work.append((g, sp))
    total = len(work)
    print(f"Total species: {total}; workers={WORKERS}, max 5 req/s global", flush=True)

    todo = [(g, sp) for (g, sp) in work if f"{g}:{sp.get('slug') or ''}" not in results]
    print(f"Remaining to process: {len(todo)}", flush=True)

    # Process in batches of 100; checkpoint after each batch.
    for start in range(0, len(todo), 100):
        batch = todo[start:start + 100]
        with ThreadPoolExecutor(max_workers=WORKERS) as ex:
            for key, entry in ex.map(
                lambda gs: process_species(client, gs[0], gs[1]), batch
            ):
                results[key] = entry
        processed = len(results)
        save_checkpoint(results, processed, client)
        print(
            f"[{processed}/{total}] checkpoint saved "
            f"(api_calls={client.calls}, retries={client.retries}, "
            f"errors={len(client.errors)}, elapsed={time.time()-t0:.0f}s)",
            flush=True,
        )

    # ---- Build outputs ----
    enrichment = {}
    review = []
    for key, e in results.items():
        out = {k: v for k, v in e.items() if not k.startswith("_")}
        enrichment[key] = out
        if e["match"] in ("none", "ambiguous", "genus_only"):
            reason = e.get("_reason", "")
            if e["match"] == "genus_only" and not reason:
                reason = "genus only"
            review.append({
                "group": e["group"], "slug": e["slug"], "name": e["name"],
                "reason": reason,
            })

    country_index = {}
    for key, e in enrichment.items():
        for cc in e.get("countries", {}):
            country_index.setdefault(cc, {"species": [], "count": 0})
            country_index[cc]["species"].append(key)
            country_index[cc]["count"] += 1
    for cc in country_index:
        country_index[cc]["species"].sort()

    with open(os.path.join(BASE_DIR, "pbdb-enrichment.json"), "w", encoding="utf-8") as f:
        json.dump(enrichment, f, ensure_ascii=False, indent=1)
    with open(os.path.join(BASE_DIR, "country-index.json"), "w", encoding="utf-8") as f:
        json.dump(country_index, f, ensure_ascii=False, indent=1)
    with open(os.path.join(BASE_DIR, "manual-review.json"), "w", encoding="utf-8") as f:
        json.dump(review, f, ensure_ascii=False, indent=1)

    # ---- Stats ----
    duration = time.time() - t0
    per_group = {}
    for g in GROUPS:
        counts = Counter(
            e["match"] for e in enrichment.values() if e["group"] == g
        )
        n = sum(counts.values())
        matched = counts.get("exact", 0) + counts.get("accepted", 0)
        per_group[g] = {"n": n, "counts": dict(counts), "matched": matched}
    total_matched = sum(v["matched"] for v in per_group.values())
    top_countries = sorted(
        country_index.items(), key=lambda kv: -kv[1]["count"]
    )[:10]
    most_covered = top_countries[0] if top_countries else (None, {"count": 0})
    named = {}
    for cc in ["US", "UK", "CN", "CA", "DE", "FR", "AU"]:
        named[cc] = country_index.get(cc, {"count": 0})["count"]

    lines = []
    lines.append("# PBDB Enrichment Stats")
    lines.append("")
    lines.append(f"- Run finished: {time.strftime('%Y-%m-%d %H:%M:%S UTC', time.gmtime())}")
    lines.append(f"- Duration: {duration/60:.1f} minutes ({duration:.0f}s)")
    lines.append(f"- Total species: {total}")
    lines.append(f"- Total matched (exact + accepted): {total_matched} "
                 f"({100*total_matched/total:.1f}%)")
    lines.append(f"- Total API calls: {client.calls}")
    lines.append(f"- Retries: {client.retries}")
    lines.append(f"- Errors: {len(client.errors)}")
    lines.append(f"- Manual review (none + ambiguous + genus_only): {len(review)}")
    lines.append(f"- Distinct countries with >=1 occurrence: {len(country_index)}")
    lines.append(f"- Most-covered country: {most_covered[0]} "
                 f"({most_covered[1]['count']} species)")
    lines.append("")
    lines.append("## Per-group match counts")
    lines.append("")
    lines.append("| Group | Total | Exact | Accepted | Matched | Rate | None | Ambiguous | Genus-only |")
    lines.append("|---|---|---|---|---|---|---|---|---|")
    for g in GROUPS:
        c = per_group[g]["counts"]
        n = per_group[g]["n"]
        m = per_group[g]["matched"]
        lines.append(
            f"| {g} | {n} | {c.get('exact',0)} | {c.get('accepted',0)} | {m} | "
            f"{100*m/n:.1f}% | {c.get('none',0)} | {c.get('ambiguous',0)} | "
            f"{c.get('genus_only',0)} |"
        )
    lines.append("")
    lines.append("## Top 10 countries by species coverage")
    lines.append("")
    for cc, v in top_countries:
        lines.append(f"- {cc}: {v['count']} species")
    lines.append("")
    lines.append("## Named country counts (species with >=1 occurrence)")
    lines.append("")
    for cc in ["US", "UK", "CN", "CA", "DE", "FR", "AU"]:
        lines.append(f"- {cc}: {named[cc]}")
    lines.append("")
    lines.append("## Errors / retries")
    lines.append("")
    if client.errors:
        for e in client.errors[:50]:
            lines.append(f"- {e}")
        if len(client.errors) > 50:
            lines.append(f"- ... and {len(client.errors)-50} more")
    else:
        lines.append("- none")
    with open(os.path.join(BASE_DIR, "pbdb-stats.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")

    print(f"DONE: {total_matched}/{total} matched in {duration/60:.1f} min, "
          f"{client.calls} API calls, {len(client.errors)} errors, "
          f"{len(review)} in manual review.", flush=True)


if __name__ == "__main__":
    main()
