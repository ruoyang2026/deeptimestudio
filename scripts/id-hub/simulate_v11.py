#!/usr/bin/env python3
"""Simulate the V1.1 hub logic against the built indexes (no browser).

Replicates FossilIdHub.tsx scoring + section-2 ranking exactly:
  country +3, state +2 (accent-insensitive), commonness >=100:+2 >=20:+1,
  trait match +2, drillable +1; sort score desc, noc desc, name.
  Section 1: country filter with fallback note. Section 2: PBDB genera
  filtered by place, ranked by place count then global noc, cap 10.
"""
import json
import re
import unicodedata

BASE = "/home/hatch/workspace/deeptimestudio-id-hub/staging/public/id"


def load(name):
    with open(f"{BASE}/{name}", encoding="utf-8") as f:
        return json.load(f)


def norm_state(s):
    return "".join(
        c for c in unicodedata.normalize("NFD", s or "")
        if unicodedata.category(c) != "Mn"
    ).lower().strip()


def commonness(noc):
    if noc >= 100:
        return "Common", 2
    if noc >= 20:
        return "Uncommon", 1
    if noc >= 1:
        return "Rare", 0
    return "No PBDB record", 0


def score_species(lst, loc, trait_map, trait_labels, key):
    out = []
    for sp in lst:
        score = 0
        reasons = []
        unknown = []
        pb = sp.get("pb")
        noc = (pb or {}).get("noc", 0)
        label, pts = commonness(noc)
        score += pts
        if loc and pb:
            states = pb.get("co", {}).get(loc["cc"])
            if states is not None:
                score += 3
                reasons.append(f"Recorded in {key['countryNames'].get(loc['cc'], loc['cc'])}")
                if loc.get("state") and any(norm_state(s) == norm_state(loc["state"]) for s in states):
                    score += 2
                    reasons.append(f"Recorded in {loc['state']}")
        t = sp.get("t")
        if t:
            for k, v in trait_map.items():
                if t.get(k) == v:
                    score += 2
                    reasons.append(f"Matches: {trait_labels.get(k, v)}")
                elif k not in t:
                    unknown.append(key["traitLabels"].get(k, k))
        else:
            for k in trait_map:
                unknown.append(key["traitLabels"].get(k, k))
        if sp.get("d") == 1:
            score += 1
        out.append({"sp": sp, "score": score, "reasons": reasons,
                    "unknown": unknown, "commonness": label})
    out.sort(key=lambda r: (-r["score"], -(r["sp"].get("pb") or {}).get("noc", 0), r["sp"]["n"]))
    return out


def section1(lst, loc, trait_map, trait_labels, key):
    all_r = score_species(lst, loc, trait_map, trait_labels, key)
    if loc:
        in_country = [r for r in all_r if r["sp"].get("pb") and loc["cc"] in r["sp"]["pb"].get("co", {})]
        if in_country:
            return in_country[:12], ""
        return all_r[:12], "fallback-note"
    return all_r[:12], ""


def section2(taxa, group, loc):
    genera = (taxa.get("groups", {}).get(group, {}).get("genera", []))
    if not genera:
        return [], ""
    scored = []
    if not loc:
        scored = [{"g": g, "locCount": 0} for g in genera]
    else:
        ns = norm_state(loc.get("state", "")) if loc.get("state") else ""
        for g in genera:
            cc_count = g.get("co", {}).get(loc["cc"], 0)
            if cc_count <= 0:
                continue
            loc_count = cc_count
            if ns:
                sc = 0
                for st_name, n in (g.get("st", {}).get(loc["cc"], {}) or {}).items():
                    if norm_state(st_name) == ns:
                        sc += n
                if sc <= 0:
                    continue
                loc_count = sc
            scored.append({"g": g, "locCount": loc_count})
    scored.sort(key=lambda m: (-m["locCount"], -m["g"]["noc"], m["g"]["n"]))
    top = scored[:10]
    note = ""
    if not loc:
        note = "no-place fallback (global noc)"
    elif not top:
        note = "no-place-match fallback (global noc)"
        fb = sorted(genera, key=lambda g: (-g["noc"], g["n"]))[:10]
        return [{"g": g, "locCount": 0} for g in fb], note
    return top, note


def main():
    key = load("key.json")
    countries = load("countries.json")
    taxa = load("pbdb-taxa.json")
    trait_labels = {"whorl": "Coiled shell", "ribs": "Strong ribs",
                    "keel": "No, the edge is rounded", "whorlShape": "Flat and disc-like"}
    print("=== TEST 1: US + Texas + coiled + strong ribs + no keel + round whorl ===")
    amm = load("ammonites.json")["species"]
    tm = {"whorl": "coiled", "ribs": "strong", "keel": "no", "whorlShape": "round"}
    res, note = section1(amm, {"cc": "US", "state": "Texas"}, tm, trait_labels, key)
    tx = [r for r in res if "Texas" in (r["sp"].get("pb") or {}).get("co", {}).get("US", [])]
    print(f"results: {len(res)} | Texas-recorded in top {len(res)}: {len(tx)}")
    for r in res[:6]:
        sp = r["sp"]
        print(f"  [{r['score']}] {sp['n']} | {sp['a']} | Texas={'Texas' in (sp.get('pb') or {}).get('co', {}).get('US', [])} | reasons={r['reasons']} | unknown={r['unknown']}")
    print("  note:", note or "(none)")

    print("\n=== TEST 1b: section 2 for the same Texas query ===")
    s2, n2 = section2(taxa, "ammonites", {"cc": "US", "state": "Texas"})
    print(f"section 2: {len(s2)} genera | note: {n2 or '(place-matched)'}")
    for m in s2[:6]:
        g = m["g"]
        print(f"  {g['n']} | {g['ei']}–{g['li']} | noc={g['noc']} | Texas count={m['locCount']} | parent={g['p']}")

    print("\n=== TEST 2: UK + two-valved brachiopod ===")
    bra = load("brachiopods.json")["species"]
    res, note = section1(bra, {"cc": "UK", "state": ""}, {}, trait_labels, key)
    print(f"UK brachiopods in results: {len(res)} | top: {[r['sp']['n'] for r in res[:3]]}")
    s2, n2 = section2(taxa, "brachiopods", {"cc": "UK", "state": ""})
    print(f"section 2 UK brachiopod genera: {len(s2)} | top: {[(m['g']['n'], m['g']['noc']) for m in s2[:3]]} | note: {n2 or '(place-matched)'}")

    print("\n=== TEST 3: nonsense combo (UK + coiled + knobs + keel + flat) ===")
    tm3 = {"whorl": "coiled", "ribs": "knobs", "keel": "yes", "whorlShape": "flat"}
    res, note = section1(amm, {"cc": "UK", "state": ""}, tm3, trait_labels, key)
    print(f"results: {len(res)} (never empty) | note: {note or '(in-country matches found)'}")

    print("\n=== TEST 4: skip location, trilobite full flow ===")
    tri = load("trilobites.json")["species"]
    tm4 = {"eyes": "large", "cephalon": "rounded", "pygidium": "large"}
    res, note = section1(tri, None, tm4, trait_labels, key)
    print(f"results: {len(res)} | top: {[r['sp']['n'] for r in res[:3]]}")
    s2, n2 = section2(taxa, "trilobites", None)
    print(f"section 2 (no place): {len(s2)} | top: {[(m['g']['n'], m['g']['noc']) for m in s2[:3]]} | note: {n2}")

    print("\n=== TEST 5: Tirolites differ? ===")
    for name in ["Tirolites cassianus", "Tirolites spinosus"]:
        sp = next(s for s in amm if s["n"] == name)
        print(f"  {name}: noc={sp['pb']['noc']} countries={list(sp['pb']['co'].keys())[:4]} syn={sp['pb'].get('syn')}")

    print("\n=== TEST 6: Meekoceras badge clarity (strong ribs answer) ===")
    sp = next(s for s in amm if s["n"] == "Meekoceras gracilitatis")
    res = score_species([sp], {"cc": "US", "state": "Texas"},
                        {"whorl": "coiled", "ribs": "strong"}, trait_labels, key)
    print(f"  reasons={res[0]['reasons']} | unknown={res[0]['unknown']} | traits={sp['t']}")

    print("\n=== TEST 7: detail links — every section-1 species has d==1? ===")
    for g in ["ammonites", "trilobites", "brachiopods"]:
        sp = load(f"{g}.json")["species"]
        print(f"  {g}: {sum(1 for s in sp if s.get('d')==1)}/{len(sp)} drillable")
    print("\n=== TEST 8: no collision remains (data-bearing species per taxon) ===")
    from collections import defaultdict
    by = defaultdict(list)
    for g in ["ammonites", "trilobites", "brachiopods"]:
        for s in load(f"{g}.json")["species"]:
            pb = s.get("pb")
            if pb and pb.get("noc", 0) > 0:
                by[pb["id"]].append(s["n"])
    dups = {t: v for t, v in by.items() if len(v) > 1}
    print("  taxa with >1 data-bearing species:", len(dups))

    print("\n=== TEST 9: section-2 Texas genera have age + noc + no photo ===")
    s2, _ = section2(taxa, "ammonites", {"cc": "US", "state": "Texas"})
    bad = [m["g"]["n"] for m in s2 if not m["g"].get("ei") or m["g"]["noc"] <= 0]
    print(f"  Texas ammonite genera in section 2: {len(s2)} | missing age/noc: {bad}")


if __name__ == "__main__":
    main()
