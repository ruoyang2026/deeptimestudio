#!/usr/bin/env python3
"""Build the fossil-ID hub's static JSONs from the species archive + PBDB enrichment.

Repo layout: lives in scripts/id-hub/.

Inputs:
  ../../data/<group>/species.json, covers.json, drillable.json (archive)
  pbdb-enrichment.json, country-index.json (this dir, from run_pbdb_enrichment.py)
  ../../public/id/key.json (trait table + country names)

Outputs (../../public/id/):
  {group}.json   — one compact record per species
  countries.json — countries with species counts + state/province lists

Run: cd scripts/id-hub && python3 build-index.py
"""
import json, os, re, sys
from datetime import date

BASE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.join(BASE, "..", "..")
STAGING = os.path.join(REPO, "public", "id")
GROUPS = {
    "ammonites": {"detail": "/ammonites"},
    "trilobites": {"detail": "/species"},
    "brachiopods": {"detail": "/brachiopods"},
}
PERIODS = ["Cambrian", "Ordovician", "Silurian", "Devonian", "Carboniferous",
           "Permian", "Triassic", "Jurassic", "Cretaceous"]

def load(name):
    with open(os.path.join(BASE, name), encoding="utf-8") as f:
        return json.load(f)

def periods_for_age(age):
    if not age:
        return []
    low = age.lower()
    return [p for p in PERIODS if p.lower() in low]

def cover_url(group, sp, covers):
    override = covers.get(sp["slug"])
    if override:
        path = f"{group}/{sp['slug']}/{override}"
    else:
        path = sp.get("cover") or (sp["images"][0]["file"] if sp.get("images") else "")
    if not path:
        return ""
    if re.match(r"^https?://", path):
        return path
    return "/" + path.lstrip("/")

def main():
    key = load(os.path.join(REPO, "public", "id", "key.json"))
    traits = key["traits"]
    country_names = key["countryNames"]
    enrich = load("pbdb-enrichment.json")
    country_index = load("country-index.json")

    os.makedirs(STAGING, exist_ok=True)
    stats = {}
    for group in GROUPS:
        db = load(os.path.join(REPO, "data", group, "species.json"))
        covers = load(os.path.join(REPO, "data", group, "covers.json")).get("covers", {})
        drillable = set(load(os.path.join(REPO, "data", group, "drillable.json")).get("slugs", []))
        gtraits = traits.get(group, {})
        out = []
        n_pb = n_trait = 0
        for sp in db["species"]:
            slug = sp["slug"]
            genus = sp["scientific_name"].split()[0].strip("?")
            enr = enrich.get(f"{group}:{slug}")
            pb = None
            if enr and enr.get("match") in ("exact", "accepted"):
                n_pb += 1
                pb = {
                    "id": enr.get("pbdb_taxon_id"),
                    "noc": enr.get("noc", 0),
                    "co": {cc: sorted(v["states"]) for cc, v in enr.get("countries", {}).items()},
                    "fm": enr.get("formations", [])[:10],
                    "amn": enr.get("age_min_ma"),
                    "amx": enr.get("age_max_ma"),
                }
            t = gtraits.get(genus)
            if t:
                n_trait += 1
            out.append({
                "s": slug,
                "n": sp["scientific_name"],
                "g": genus,
                "a": sp.get("age", ""),
                "p": periods_for_age(sp.get("age", "")),
                "c": cover_url(group, sp, covers),
                "d": 1 if slug in drillable else 0,
                "t": t,
                "pb": pb,
            })
        out.sort(key=lambda r: r["n"])
        with open(os.path.join(STAGING, f"{group}.json"), "w", encoding="utf-8") as f:
            json.dump({"group": group, "version": 1, "total": len(out),
                       "generated": date.today().isoformat(),
                       "species": out}, f, ensure_ascii=False, separators=(",", ":"))
        stats[group] = {"total": len(out), "pb_matched": n_pb, "trait_tagged": n_trait}
        print(f"{group}: {len(out)} species, PBDB matched {n_pb}, trait-tagged {n_trait}")

    countries = []
    for cc, entry in country_index.items():
        states = set()
        for key in entry["species"]:
            enr = enrich.get(key)
            if enr:
                states.update(enr.get("countries", {}).get(cc, {}).get("states", []))
        countries.append({"cc": cc, "name": country_names.get(cc, cc),
                          "n": len(entry["species"]), "states": sorted(states)})
    countries.sort(key=lambda c: (-c["n"], c["name"]))
    with open(os.path.join(STAGING, "countries.json"), "w", encoding="utf-8") as f:
        json.dump({"version": 1, "generated": date.today().isoformat(), "countries": countries},
                  f, ensure_ascii=False, separators=(",", ":"))
    print(f"countries.json: {len(countries)} countries; top: " +
          ", ".join(f"{c['name']}({c['n']})" for c in countries[:8]))
    for g, s in stats.items():
        print(g, s)

if __name__ == "__main__":
    main()
