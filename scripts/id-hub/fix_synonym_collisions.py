#!/usr/bin/env python3
"""Fix PBDB synonym collisions in the enrichment data (V1.1).

Cause (found 2026-12-08): the V1 enrichment matched each archive name to a
PBDB taxon and copied that taxon's occurrences onto the archive species.
When PBDB treats an archive name as a synonym of another archive species
(e.g. Tirolites spinosus -> Tirolites cassianus, txn:175252), BOTH cards
showed the same occurrence count and the same country list — it looked like
a copy error. It was not a copy error: PBDB's answer really is that taxon.
The fix is attribution, not a different taxon: one PBDB taxon shows its
occurrence data on exactly ONE archive card (the keeper); every other
archive name mapping to that taxon gets a synonym note and no occurrence
data of its own.

Keeper selection, in order:
  1. the member whose name matches PBDB's accepted name (same species
     after normalising subgenus parentheses and spelling variants
     with epithet edit distance <= 2);
  2. else a member whose genus matches the accepted name's genus;
  3. else the alphabetically first member (deterministic).
The keeper keeps the taxon's data. If the keeper's own name differs from
the accepted name, the index carries the accepted name so the hub can show
"PBDB records under <accepted name>".

This script fixes pbdb-enrichment.json + pbdb-checkpoint.json in place,
regenerates country-index.json, and writes synonym-collisions.json.
It does NOT call the PBDB API: the PBDB answers are already recorded in
the enrichment (accepted_name + pbdb_taxon_id per species).

Run: python3 fix_synonym_collisions.py
"""
import json
import os
import re
from collections import defaultdict

BASE = os.path.dirname(os.path.abspath(__file__))


def norm_name(name):
    n = (name or "").lower()
    n = re.sub(r"\([^)]*\)", " ", n)  # strip subgenus "(...)"
    n = re.sub(r"[^a-z ]", " ", n)
    n = re.sub(r"\s+", " ", n).strip()
    return n


def lev(a, b):
    if a == b:
        return 0
    if abs(len(a) - len(b)) > 2:
        return 99
    prev = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        cur = [i] + [0] * len(b)
        for j, cb in enumerate(b, 1):
            cur[j] = min(prev[j] + 1, cur[j - 1] + 1,
                         prev[j - 1] + (0 if ca == cb else 1))
        prev = cur
    return prev[len(b)]


def same_species(a, b):
    """True if two names are the same species (genus equal; epithet equal
    or a spelling variant within edit distance 2)."""
    ta, tb = norm_name(a).split(), norm_name(b).split()
    if len(ta) < 2 or len(tb) < 2:
        return norm_name(a) == norm_name(b)
    if ta[0] != tb[0]:
        return False
    return ta[1] == tb[1] or lev(ta[1], tb[1]) <= 2


def resolve_collisions(enrichment):
    """Apply the keeper rule. Returns (collisions_report, n_cleared)."""
    by_txn = defaultdict(list)
    for key, e in enrichment.items():
        if e.get("pbdb_taxon_id") and e.get("match") in ("exact", "accepted"):
            by_txn[e["pbdb_taxon_id"]].append(key)

    report = []
    n_cleared = 0
    for txn, keys in sorted(by_txn.items()):
        if len(keys) < 2:
            continue
        acc = enrichment[keys[0]].get("accepted_name") or ""
        acc_genus = norm_name(acc).split()[0] if norm_name(acc).split() else ""

        def keeper_rank(k):
            name = enrichment[k].get("name", "")
            # 0: exact match with the accepted name (subgenus kept) —
            # e.g. "Redlichia takooensis" beats "Redlichia (Redlichia)
            # takooensis" when the accepted name has no subgenus.
            if name.strip().lower() == acc.strip().lower():
                return 0
            if norm_name(name) == norm_name(acc):
                return 1
            if same_species(name, acc):
                return 2
            if norm_name(name).split() and norm_name(name).split()[0] == acc_genus:
                return 3
            return 4

        ordered = sorted(keys, key=lambda k: (keeper_rank(k), enrichment[k].get("name", "")))
        keeper = ordered[0]
        cleared = []
        for k in ordered[1:]:
            e = enrichment[k]
            e["synonym_of"] = acc
            e["noc"] = 0
            e["occ_count"] = 0
            e["countries"] = {}
            e["formations"] = []
            e["age_min_ma"] = None
            e["age_max_ma"] = None
            e["age_label"] = None
            cleared.append(e.get("name", k))
            n_cleared += 1
        ke = enrichment[keeper]
        if norm_name(ke.get("name", "")) != norm_name(acc):
            ke["accepted_name_note"] = acc
        report.append({
            "pbdb_taxon_id": txn,
            "accepted_name": acc,
            "keeper": ke.get("name"),
            "keeper_key": keeper,
            "synonyms_cleared": cleared,
        })
    return report, n_cleared


def regen_country_index(enrichment):
    index = {}
    for key, e in enrichment.items():
        for cc in e.get("countries", {}):
            index.setdefault(cc, {"species": [], "count": 0})
            index[cc]["species"].append(key)
            index[cc]["count"] += 1
    for cc in index:
        index[cc]["species"].sort()
    return index


def main():
    with open(os.path.join(BASE, "pbdb-enrichment.json"), encoding="utf-8") as f:
        enrichment = json.load(f)
    ckpt_path = os.path.join(BASE, "pbdb-checkpoint.json")
    with open(ckpt_path, encoding="utf-8") as f:
        ckpt = json.load(f)
    ck_results = ckpt.get("results", {})
    print(f"enrichment entries: {len(enrichment)}; checkpoint results: {len(ck_results)}")

    report, n_cleared = resolve_collisions(enrichment)
    print(f"collision groups: {len(report)}; species cleared to synonym notes: {n_cleared}")
    for r in report:
        print(f"  {r['pbdb_taxon_id']} acc={r['accepted_name']!r} keeper={r['keeper']!r} "
              f"cleared={r['synonyms_cleared']}")

    # Apply the same fix to the checkpoint so a future re-run keeps it.
    # (checkpoint entries are keyed the same way; fix them by key)
    by_txn_ck = defaultdict(list)
    for key, e in ck_results.items():
        if e.get("pbdb_taxon_id") and e.get("match") in ("exact", "accepted"):
            by_txn_ck[e["pbdb_taxon_id"]].append(key)
    n_ck = 0
    for r in report:
        txn = r["pbdb_taxon_id"]
        keys = by_txn_ck.get(txn, [])
        keeper_key = r["keeper_key"]
        for k in keys:
            if k == keeper_key:
                if r["keeper"] != r["accepted_name"]:
                    ck_results[k]["accepted_name_note"] = r["accepted_name"]
                continue
            e = ck_results[k]
            e["synonym_of"] = r["accepted_name"]
            e["noc"] = 0
            e["occ_count"] = 0
            e["countries"] = {}
            e["formations"] = []
            e["age_min_ma"] = None
            e["age_max_ma"] = None
            e["age_label"] = None
            n_ck += 1
    print(f"checkpoint entries cleared: {n_ck}")

    with open(os.path.join(BASE, "pbdb-enrichment.json"), "w", encoding="utf-8") as f:
        json.dump(enrichment, f, ensure_ascii=False, indent=1)
    with open(ckpt_path, "w", encoding="utf-8") as f:
        json.dump(ckpt, f, ensure_ascii=False)
    with open(os.path.join(BASE, "synonym-collisions.json"), "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=1)
    with open(os.path.join(BASE, "country-index.json"), "w", encoding="utf-8") as f:
        json.dump(regen_country_index(enrichment), f, ensure_ascii=False, indent=1)

    matched = sum(1 for e in enrichment.values()
                  if e.get("match") in ("exact", "accepted") and e.get("noc", 0) > 0)
    print(f"species with PBDB occurrence data after fix: {matched}/{len(enrichment)}")
    print("Wrote pbdb-enrichment.json, pbdb-checkpoint.json, "
          "synonym-collisions.json, country-index.json")


if __name__ == "__main__":
    main()
