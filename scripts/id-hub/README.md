# Fossil-ID hub — pipeline scripts

Build-time scripts for the homepage fossil-identification hub. They run
**locally** and produce static JSON that is committed to `public/id/` — the
hub itself is fully static (Vercel free tier, no backend).

## Files

| File | What it does |
|---|---|
| `run_pbdb_enrichment.py` | Matches every species in `data/<group>/species.json` against the Paleobiology Database (PBDB) API and writes the occurrence data. First run takes ~13 min for 2,606 species; later runs resume from the checkpoint and only fetch new names. Also resolves PBDB synonym collisions (one taxon → one archive card; see `synonym-collisions.json`). |
| `build_pbdb_taxa.py` | PBDB taxon pull for results section 2: top 150 PBDB-only genera per group (not in the photo archive), ranked by global occurrence count, with parent taxon, age range and country/state occurrence counts. ~2 min, ~470 API calls. Re-run whenever the archive grows — genera that enter the archive drop out of section 2 automatically. |
| `build-index.py` | Merges the archive data + PBDB enrichment + `public/id/key.json` traits into the hub's runtime JSONs (`public/id/<group>.json`, `public/id/countries.json`). Run after every data change. |
| `fix_synonym_collisions.py` | One-off repair tool for the V1.1 collision fix (applies the keeper rule to existing enrichment + checkpoint files). Not part of the regular workflow — the rule now lives in `run_pbdb_enrichment.py`. |
| `simulate_v11.py` | Simulates the hub's scoring + section-2 ranking against the built indexes (no browser): the 5 standard flows + Tirolites + badge-clarity + detail-link + no-collision checks. Run before pushing. |
| `pbdb-checkpoint.json` | Resume state for the PBDB run — **commit it**. Without it, a re-run re-fetches all 2,606 names. |
| `pbdb-enrichment.json` | Per-species PBDB result (accepted taxon, occurrence count, countries + states). Species PBDB merges into another archive species carry `synonym_of` and no occurrence data. |
| `country-index.json` | Countries + states with species counts, derived from the enrichment. |
| `manual-review.json` | Names PBDB could not match (1,418 at launch) — leave them unmatched, never guess. |
| `pbdb-stats.md` | Human-readable match-rate summary from the last run. |
| `synonym-collisions.json` | The 39 PBDB taxa shared by >1 archive species, with the keeper + cleared synonyms. |
| `pbdb-taxa.json` | The section-2 genus pull (same file as `public/id/pbdb-taxa.json`, kept here for the record). |
| `pbdb-taxa-stats.md` | Human-readable summary of the taxon pull. |

## Workflow (see `docs/id-classification.md` for the full runbook)

```
# After adding species to data/<group>/species.json:
cd scripts/id-hub
python3 run_pbdb_enrichment.py   # incremental via checkpoint; only new names
python3 build_pbdb_taxa.py       # re-pull top PBDB-only genera; archive genera drop out of section 2
python3 build-index.py           # regenerates public/id/*.json + countries.json
python3 simulate_v11.py          # run the test cases against the built indexes
# then update the totals (banner + hub + metadata) and run the verification
# checklist in docs/id-classification.md §7, then push.
```

## PBDB notes

Free API, no key. `taxa/list.json?match_name=` resolves a name to its
accepted taxon + occurrence count (`noc`); `occs/list.json?taxon_id=…` returns
global occurrences (country `cc2`, state `stp`, formation, age). Never run an
unfiltered `occs` query — it times out; always filter by taxon. PBDB is
CC-BY 4.0 and is credited in the hub footer.

Match rate at launch (2026-12-08): 1,188/2,606 species (45.6%) — trilobites
50.3%, ammonites 50.9%, brachiopods 28.7%. Unmatched species stay in the hub
with no PBDB block; they are never excluded from results.
