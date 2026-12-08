# Fossil ID hub — how it works

Homepage = interactive fossil identification. No backend, no model training,
no photo AI. All data is static JSON built ahead of time; the browser filters
it client-side. The same hub also lives at `/identify` (same component, its
own page, for nav + sitemap + SEO).

## User flow

1. **Where** — country, then state/province (both optional; "I don't know"
   skips). Data: PBDB occurrences. Country list is the 97 countries PBDB has
   occurrences for, with per-country species counts.
2. **Shape** — 6 picture cards pick the group: coiled shell / straight shell
   → ammonites; two-valved fan shell → brachiopods; segmented body →
   trilobites; star-shaped stem pieces → crinoid guidance (group answer
   only — a stem piece alone almost never identifies to species); "something
   else" → guidance + r/fossilid link.
3. **Details** — 1–3 group-level questions with pictures in words
   (ammonites: ribs / keel / whorl; trilobites: eyes / cephalon / pygidium;
   brachiopods: outline / ornament / fold). Every question has "Not sure".
   Choosing a shape card pre-fills one trait (e.g. coiled → `whorl: coiled`).
4. **Matches** — shortlist of up to 12 similar species with photos, age,
   locality, commonness and *why* each one matches; 6 shown first, "Show
   more" reveals the rest. Promise is honest: "likely matches, not
   certain". If nothing is recorded from the user's country, the hub says so
   plainly and shows the best overall matches instead of a blank page.
   Uncertain case → r/fossilid. A "Print my ID chart" button prints the
   shortlist (print CSS in `styles/globals.css` hides the nav, banner and
   hub chrome).

## Scoring (client-side, `FossilIdHub.tsx`)

- Recorded in the user's country: +3; in the user's state/province: +2.
- Commonness from PBDB occurrence count (noc): ≥100 → +2, ≥20 → +1.
- Each matching morphology trait: +2. Mismatch: 0 — never negative, so an
  incomplete trait table can never exclude the right answer.
- Species with a detail page (drillable): +1.
- Sort: score desc, then noc desc, then name. Top 12 kept, 6 shown first.
- Location is a bonus + a fallback note, never a hard filter: species
  without PBDB data are never excluded.

## Data files (`public/id/`)

- `key.json` — decision tree (hand-designed): shapes, questions, genus-level
  trait table, country display names. Traits are curated by hand at genus
  level; genera not listed have unknown traits and are never filtered out.
  Never auto-extract traits from the technical species descriptions.
  `version: 1` at launch.
- `countries.json` — countries with species counts + state/province lists,
  derived from PBDB enrichment. `version: 1` at launch.
- `<group>.json` (ammonites / trilobites / brachiopods) — one compact record
  per species: slug, name, genus, age string, periods, cover image URL,
  drillable flag, trait tags, PBDB block (taxon id, noc, countries→states,
  formations, age range in Ma). Fetched lazily, one group at a time.
  `version: 1` at launch.

Record shape (`<group>.json`):

```json
{
  "s": "agoniatites-vanuxemi",
  "n": "Agoniatites vanuxemi",
  "g": "Agoniatites",
  "a": "Middle Devonian, Eifelian to Givetian",
  "p": ["Devonian"],
  "c": "https://upload.wikimedia.org/...jpg",
  "d": 1,
  "t": {"ribs": "smooth", "keel": "no", "whorlShape": "round"},
  "pb": {"id": "txn:14603", "noc": 42, "co": {"US": ["Pennsylvania"]},
         "fm": ["Hamilton Group"], "amn": 382.7, "amx": 393.3}
}
```

Cover URL rules (same as `lib/<group>.ts` `getCover`/`imgSrc`): absolute
http(s) URLs pass through; otherwise `/<path>` under `public/`. Cover
overrides in `data/<group>/covers.json` win over the `cover` field.

Trait coverage at launch: 132 genera hand-tagged (ammonites 57, trilobites
41, brachiopods 34), covering 718/2,606 species (27.5%) — ammonites 239/1,094
(21.9%), trilobites 234/913 (25.6%), brachiopods 245/599 (40.9%). The other
72.5% default to unknown traits: they are never excluded, they just rank on
location + commonness. Top 100 genera per group already cover ~49% of all
species; the rest can be tagged in batches later (see
`docs/id-classification.md`).

## Build-time pipeline (run on a local machine, not at runtime)

In the repo: `scripts/id-hub/` (see its README). The pipeline lives with the
project so the next operator can re-run it after a new volume lands.

1. **PBDB enrichment** (`run_pbdb_enrichment.py`): for each of the 2,606
   species names, `taxa/list.json?match_name=` gives the accepted name +
   taxon id + occurrence count; then `occs/list.json?taxon_id=…&show=loc,strat`
   (global, no country filter) aggregates countries, states, formations and
   age range. Unmatched or ambiguous names go to `manual-review.json` —
   never guessed. Output: `pbdb-enrichment.json`, `country-index.json`,
   `manual-review.json`, `pbdb-stats.md`, `pbdb-checkpoint.json`
   (commit the checkpoint — it makes the next run incremental).
2. **Index build** (`build-index.py`): merges `data/<group>/species.json` +
   `drillable.json` + `covers.json` + enrichment + the trait table from
   `public/id/key.json` into `public/id/<group>.json` and
   `public/id/countries.json`.
3. Re-run monthly or when a new volume lands. Brachiopod Vol. 4 (200
   species) is NOT in `data/brachiopods/species.json` yet — the hub launches
   with 599 brachiopods; re-run the pipeline after Vol. 4 is added
   (see `docs/id-classification.md` for the full update runbook).

PBDB match at launch (2026-12-08): 1,188/2,606 species (45.6%) —
trilobites 459/913 (50.3%), ammonites 557/1,094 (50.9%), brachiopods
172/599 (28.7%). 97 countries with ≥1 occurrence. Top: China 805, United
States 181, Russia 117, Canada 102, Kazakhstan 100, India 96, United
Kingdom 62 (PBDB code `UK`, not `GB`), Pakistan 61. US coverage by group:
ammonites 67, trilobites 60, brachiopods 54. The 1,418 unmatched names are
mostly Chinese endemics and names PBDB does not carry; they stay in the hub
with no PBDB block.

## Test cases (verified against the built indexes, 2026-12-08)

1. Texas + coiled + strong ribs + no keel + round whorl → top 6 includes
   3 Texas-recorded ammonites (Douvilleiceras mammillatum, Paraceltites
   elegans, Dombarites choctawensis). ✓
2. UK + two-valved brachiopod → 25 UK-recorded brachiopods; top matches
   Atrypa reticularis, Linoproductus cora, Eospirifer radiatus. ✓
   (Country code is `UK` — PBDB does not use `GB`.)
3. Nonsense combination → graceful fallback note, never a blank page. ✓
   (Implemented: when no species is recorded from the chosen country, the
   hub says so and shows the best overall matches.)
4. Skip-location full flow → results ranked on traits + commonness. ✓
5. Mobile layout → 6 shape cards, no overflow (CSS grid collapses to one
   column at ≤720px). Verify in a live browser after deploy.

## Sources / licence

- Occurrence data: Paleobiology Database (PBDB), CC-BY 4.0 — credited on
  every results view.
- Photos and species data: Deep Time Studio fossil archive (see the archive
  pages for per-specimen credits).
