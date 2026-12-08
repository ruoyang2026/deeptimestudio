#!/usr/bin/env python3
"""Build-time PBDB taxon pull for the fossil-ID hub, section 2.

The hub's identification backbone is PBDB, not just the 2,606-species photo
archive. After the user's answers, results show two sections:
  (1) "In our photo archive" — archive species with photos + detail links.
  (2) "Also in PBDB — not in our archive yet" — PBDB genera matching the
      group (+ location if given), with PBDB info only (no photo).

This script pulls, per group (Ammonoidea / Trilobita / Brachiopoda):
  - all genus-rank descendants from taxa/list.json (base_name + rel=all_children),
  - keeps genera with >= 1 occurrence, ranked by occurrence count (noc),
  - skips genera already in the photo archive (their species are section 1),
  - takes the top 150 PBDB-only genera per group,
  - fetches up to 2,000 occurrences each (occs/list.json?show=loc) and
    aggregates country + state counts for location ranking.

Output: pbdb-taxa.json (public/id/) + pbdb-taxa-stats.md.
Stdlib only. Same rate limit as the enrichment script (max 5 req/s).

What PBDB does NOT provide: taxa/list.json has NO prose description field
for a taxon — no diagnosis, no remarks. Section 2 therefore shows exactly
what PBDB returns: name, rank, parent taxon, author, age range (interval
names + Ma), occurrence count, and distribution (countries/states).
Never invent a description for a PBDB taxon.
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
STAGING = os.path.join(os.path.dirname(BASE_DIR), "staging", "public", "id")
PBDB = "https://paleobiodb.org/data1.2"
UA = {"User-Agent": "DeepTimeStudio-PBDB-enrichment/1.0 (research; contact via deep-time-studio.com)"}
GROUPS = {
    "ammonites": {"pbdb_taxon": "Ammonoidea", "pbdb_taxon_id": "txn:14505"},
    "trilobites": {"pbdb_taxon": "Trilobita", "pbdb_taxon_id": "txn:19100"},
    "brachiopods": {"pbdb_taxon": "Brachiopoda", "pbdb_taxon_id": "txn:26322"},
}
TOP_N = 150          # PBDB-only genera kept per group
OCC_CAP = 2000       # max occurrences pulled per genus (500/page)
WORKERS = 4
MIN_INTERVAL = 0.2   # max 5 requests/second globally


class RateLimiter:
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
        for attempt in range(4):
            self._limiter.wait()
            try:
                req = urllib.request.Request(url, headers=UA)
                with urllib.request.urlopen(req, timeout=30) as resp:
                    with self._lock:
                        self.calls += 1
                    return json.load(resp)
            except urllib.error.HTTPError as e:
                with self._lock:
                    self.calls += 1
                last_err = f"HTTP {e.code} {url}"
                if e.code not in (429, 500, 502, 503, 504) or attempt == 3:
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


def archive_genera(group):
    """Genus names in the photo archive for this group (lowercased)."""
    path = os.path.join(BASE_DIR, f"species-{group}.json")
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    out = set()
    for sp in data["species"]:
        name = (sp.get("scientific_name") or "").strip()
        if not name:
            continue
        genus = name.split()[0].strip("?").lower()
        genus = re.sub(r"[^a-z]", "", genus)
        if genus:
            out.add(genus)
    return out


def fetch_genera(client, group, pbdb_taxon):
    """All genus-rank descendants of the group taxon, paged."""
    out = []
    offset = 0
    while True:
        data = client.get_json("/taxa/list.json", {
            "base_name": pbdb_taxon, "rel": "all_children", "rank": "genus",
            "limit": 1000, "offset": offset, "show": "attr,app,parent",
        })
        if data is None:
            raise RuntimeError(f"taxa list failed for {group} at offset {offset}")
        recs = data.get("records", [])
        out.extend(recs)
        if len(recs) < 1000:
            break
        offset += 1000
    return out


def fetch_occs(client, taxon_id):
    """Up to OCC_CAP occurrence records (500/page). Returns (records, capped)."""
    out = []
    offset = 0
    while len(out) < OCC_CAP:
        data = client.get_json("/occs/list.json", {
            "taxon_id": taxon_id, "show": "loc", "limit": 500, "offset": offset,
        })
        if data is None:
            return None, False
        recs = data.get("records", [])
        out.extend(recs)
        if len(recs) < 500:
            break
        offset += 500
    return out[:OCC_CAP], len(out) >= OCC_CAP


def aggregate_occs(records):
    """All countries and all states with counts — no truncation. Section 2
    filters by place, so a cut-off list would silently drop real matches
    (e.g. Texas as a genus's 6th state). The file stays small (~300 KB)."""
    countries = Counter()
    states = {}
    for r in records:
        cc = r.get("cc2")
        if not cc:
            continue
        countries[cc] += 1
        stp = r.get("stp")
        if stp:
            states.setdefault(cc, Counter())[stp] += 1
    co = dict(countries.most_common())
    st = {cc: dict(c.most_common()) for cc, c in states.items()}
    return co, st


def process_genus(client, rec):
    occs, capped = fetch_occs(client, rec["oid"])
    if occs is None:
        return None
    co, st = aggregate_occs(occs)
    return {
        "n": rec["nam"],
        "t": rec["oid"],
        "r": "genus",
        "p": rec.get("prl") or "",
        "a": rec.get("att") or "",
        "eag": rec.get("fea"),
        "lag": rec.get("lla"),
        "ei": rec.get("tei") or "",
        "li": rec.get("tli") or "",
        "noc": int(rec.get("noc") or 0),
        "co": co,
        "st": st,
        "sm": bool(capped and (rec.get("noc") or 0) > OCC_CAP),
    }


def main():
    t0 = time.time()
    client = PBDBClient()
    out_groups = {}
    stats = {}
    for group, cfg in GROUPS.items():
        genera = fetch_genera(client, group, cfg["pbdb_taxon"])
        with_noc = [g for g in genera if (g.get("noc") or 0) >= 1]
        # Drop synonym genera: PBDB marks them with an accepted name (acn)
        # when present; without acn the record is the accepted name itself.
        valid = [g for g in with_noc
                 if not g.get("acn") or g.get("acn") == g.get("nam")]
        valid.sort(key=lambda g: (-(g.get("noc") or 0), g.get("nam") or ""))
        arch = archive_genera(group)
        selected = []
        skipped_archive = 0
        for g in valid:
            gname = re.sub(r"[^a-z]", "", (g.get("nam") or "").lower())
            if gname in arch:
                skipped_archive += 1
                continue
            selected.append(g)
            if len(selected) >= TOP_N:
                break
        print(f"{group}: {len(genera)} genera total, {len(with_noc)} with noc>=1, "
              f"{len(valid)} valid, {skipped_archive} already in archive, "
              f"selected top {len(selected)} PBDB-only "
              f"(noc cutoff {selected[-1].get('noc') if selected else 0})", flush=True)
        with ThreadPoolExecutor(max_workers=WORKERS) as ex:
            results = list(ex.map(lambda g: process_genus(client, g), selected))
        genera_out = [r for r in results if r is not None]
        print(f"{group}: occurrence data fetched for {len(genera_out)}/{len(selected)} "
              f"(api_calls={client.calls})", flush=True)
        out_groups[group] = {
            "pbdb_taxon": cfg["pbdb_taxon"],
            "pbdb_taxon_id": cfg["pbdb_taxon_id"],
            "genera": genera_out,
        }
        stats[group] = {
            "genera_total": len(genera),
            "with_noc": len(with_noc),
            "valid": len(valid),
            "skipped_archive": skipped_archive,
            "selected": len(selected),
            "with_occs": len(genera_out),
            "noc_cutoff": selected[-1].get("noc") if selected else 0,
            "noc_top": selected[0].get("noc") if selected else 0,
        }

    payload = {
        "version": 1,
        "generated": time.strftime("%Y-%m-%d", time.gmtime()),
        "source": "Paleobiology Database (PBDB), CC-BY 4.0",
        "note": ("Top PBDB-only genera per group (not in the photo archive), "
                 "ranked by global occurrence count. No description field "
                 "exists in PBDB taxa records — only name, rank, parent, "
                 "author, age range, occurrence count and distribution."),
        "groups": out_groups,
    }
    os.makedirs(STAGING, exist_ok=True)
    with open(os.path.join(STAGING, "pbdb-taxa.json"), "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, separators=(",", ":"))
    with open(os.path.join(BASE_DIR, "pbdb-taxa.json"), "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=1)
    size = os.path.getsize(os.path.join(STAGING, "pbdb-taxa.json"))
    print(f"Wrote public/id/pbdb-taxa.json ({size/1024:.0f} KB) + pbdb/pbdb-taxa.json")

    lines = ["# PBDB Taxon Pull Stats", "",
             f"- Run finished: {time.strftime('%Y-%m-%d %H:%M:%S UTC', time.gmtime())}",
             f"- Duration: {(time.time()-t0)/60:.1f} minutes",
             f"- Total API calls: {client.calls} (retries {client.retries}, errors {len(client.errors)})",
             f"- Output: public/id/pbdb-taxa.json ({size/1024:.0f} KB)",
             "",
             "## Per group (top PBDB-only genera, ranked by global noc)",
             "",
             "| Group | Genera in PBDB | noc>=1 | Valid | Already in archive | Selected | With occs | noc cutoff | Top noc |",
             "|---|---|---|---|---|---|---|---|---|"]
    for g, s in stats.items():
        lines.append(f"| {g} | {s['genera_total']} | {s['with_noc']} | {s['valid']} | "
                     f"{s['skipped_archive']} | {s['selected']} | {s['with_occs']} | "
                     f"{s['noc_cutoff']} | {s['noc_top']} |")
    lines += ["",
              "## Notes",
              "",
              "- Genera are PBDB-only: any genus already in the photo archive is "
              "skipped (its species appear in section 1).",
              "- Occurrence counts by country/state come from up to 2,000 "
              "occurrence records per genus (PBDB `occs/list.json?show=loc`). "
              "Genera with noc > 2,000 are flagged `sm: true` — their "
              "country/state counts are from the first 2,000 records and are "
              "used for ranking only, never displayed as exact counts. The "
              "displayed occurrence count is always the exact global `noc` "
              "from the taxa record.",
              "- PBDB taxa records carry NO prose description field. Section 2 "
              "shows name, rank, parent taxon, author, age range (interval "
              "names + Ma), exact global occurrence count, and distribution.",
              ""]
    if client.errors:
        lines.append("## Errors")
        lines += [f"- {e}" for e in client.errors[:20]]
    with open(os.path.join(BASE_DIR, "pbdb-taxa-stats.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")
    print(f"DONE in {(time.time()-t0)/60:.1f} min, {client.calls} API calls, "
          f"{len(client.errors)} errors.", flush=True)


if __name__ == "__main__":
    main()
