# Fossil ID hub — how it works

Homepage = interactive fossil identification. No backend, no model training,
no photo AI. All data is static JSON built ahead of time; the browser filters
it client-side. The same hub also lives at `/identify` (same component, its
own page, for nav + sitemap + SEO).

## User flow

1. **Where** — country, then state/province (both optional; "I don't know"
   skips). Data: PBDB occurrences. Country list is the 97 countries PBDB has
   occurrences for, with per-country species counts. Once a country with
   states is picked, a prominent "Narrow it to a state or province?"
   block appears — the state step was easy to miss in V1 (it sat inline
   under the country select), so V1.1 makes it a separate, labelled block.
2. **Shape** — 6 picture cards pick the group: coiled shell / straight shell
   → ammonites; two-valved fan shell → brachiopods; segmented body →
   trilobites; star-shaped stem pieces → crinoid guidance (group answer
   only — a stem piece alone almost never identifies to species); "something
   else" → guidance + r/fossilid link.
3. **Details** — 1–3 group-level questions with pictures in words
   (ammonites: ribs / keel / whorl; trilobites: eyes / cephalon / pygidium;
   brachiopods: outline / ornament / fold). Every question has "Not sure".
   Choosing a shape card pre-fills one trait (e.g. coiled → `whorl: coiled`).
4. **Matches** — two sections (see below). Promise is honest: "likely
   matches, not certain". If nothing is recorded from the user's country,
   the hub says so plainly and shows the best overall matches instead of a
   blank page. Uncertain case → r/fossilid. A "Print my ID chart" button
   prints the shortlist (print CSS in `styles/globals.css` hides the nav,
   banner and hub chrome).

## Results — two sections

**Section 1, "In our photo archive"** — up to 12 similar species from the
2,606-species archive, with photos, age, locality, commonness and *why*
each one matches; 6 shown first, "Show more" reveals the rest. Every card
links to the live species detail page (all 2,606 species are drillable, so
`d == 1` for every record). A card shows two extra notes where they apply:
- *Synonym note* — "PBDB lists this as a synonym of X — no separate
  occurrence record" (see "Synonym collisions" below).
- *Accepted-name note* — "PBDB records under X" on the keeper card when
  its own name differs from PBDB's accepted name.
- *Unknown traits* — when a genus has no trait data for an answered
  question, the card says so plainly ("Ribs: not recorded for this
  genus") instead of silently omitting the badge. A mismatch (genus
  trait known and different, e.g. Meekoceras ribs = smooth vs an answer
  of strong) is NOT an unknown — it correctly earns no badge.

**Section 2, "Also in PBDB — not in our archive yet"** — the PBDB-centred
backbone. The top PBDB genera for the group that match the user's place
(ranked by occurrence count in that place, then by global occurrence
count), capped at 10. Each entry shows exactly what PBDB returns: genus
name + author, rank (genus), parent taxon, age range (interval names +
Ma), exact global occurrence count, and distribution (top countries).
Each is marked "Possible match — needs more detail" and "No photo yet —
not in our archive". **PBDB taxa carry NO prose description field** —
`taxa/list.json` returns name, rank, parent, author, age and occurrence
count only — so no description is shown or invented. Age is display-only
in V1.1: the flow does not ask the user for an age, so section 2 is
matched by group + place, not by age. If no PBDB genus is recorded from
the chosen place, the section falls back to the most common genera
worldwide and says so. No per-genus link to PBDB is shown: the PBDB
classic taxon pages (`/classic/basicTaxonInfo`) return 403 to automated
checks from our server, so the link is unverified — the section footer
links to paleobiodb.org instead, and each entry shows its PBDB taxon id
in small text.

## Scoring (client-side, `FossilIdHub.tsx`)

- Recorded in the user's country: +3; in the user's state/province: +2.
  State names are compared accent-insensitively ("Quebec" == "Québec" —
  PBDB stores both spellings).
- Commonness from PBDB occurrence count (noc): ≥100 → +2, ≥20 → +1.
- Each matching morphology trait: +2. Mismatch: 0 — never negative, so an
  incomplete trait table can never exclude the right answer. Unknown trait
  (genus has no data for that key): 0 points + a "not recorded" note.
- Species with a detail page (drillable): +1.
- Sort: score desc, then noc desc, then name. Top 12 kept, 6 shown first.
- Location is a bonus + a fallback note, never a hard filter: species
  without PBDB data are never excluded.

## Data files (`public/id/`)

- `key.json` — decision tree (hand-designed): shapes, questions, genus-level
  trait table, `traitLabels` (human labels for the "not recorded" notes),
  country display names. Traits are curated by hand at genus level; genera
  not listed have unknown traits and are never filtered out. Never
  auto-extract traits from the technical species descriptions.
  `version: 2` (V1.1).
- `countries.json` — countries with species counts + state/province lists,
  derived from PBDB enrichment. `version: 2` (V1.1; US 169, China 767
  after the synonym-collision fix — see below).
- `<group>.json` (ammonites / trilobites / brachiopods) — one compact record
  per species: slug, name, genus, age string, periods, cover image URL,
  drillable flag, trait tags, PBDB block (taxon id, noc, countries→states,
  formations, age range in Ma, plus `syn` / `an` where they apply).
  Fetched lazily, one group at a time. `version: 2` (V1.1).
- `pbdb-taxa.json` — NEW in V1.1: top 150 PBDB-only genera per group
  (not in the photo archive), ranked by global occurrence count, each with
  parent taxon, author, age range, exact global noc, and full
  country/state occurrence counts for place ranking. `version: 1`.
  171 KB. Fetched lazily when results are computed, so it never slows the
  first paint.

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

## Synonym collisions (fixed in V1.1)

PBDB sometimes treats an archive name as a synonym of another archive
species — e.g. *Tirolites spinosus* → *Tirolites cassianus* (txn:175252).
The V1 enrichment copied the accepted taxon's occurrences onto both names,
so both cards showed identical distribution + "84 PBDB records". That was
not a copy error: PBDB's answer really is that taxon (verified live:
txn:175252 is *Tirolites cassianus*, species, 84 occurrences). The fix is
attribution, not a different taxon: **one PBDB taxon shows its occurrence
data on exactly one archive card** (the keeper); every other archive name
mapping to that taxon shows a synonym note and no occurrence data.

- 39 collision groups found in the 2,606-species enrichment; 45 species
  now show a synonym note instead of shared data
  (`synonym-collisions.json` lists them all).
- Keeper order: (0) exact match with PBDB's accepted name; (1) normalised
  match (subgenus stripped); (2) same species (spelling variant, epithet
  edit distance ≤ 2); (3) same genus as the accepted name;
  (4) alphabetically first (deterministic).
- Example: *Tirolites cassianus* keeps 84 records (BA, BG, CN, HR, HU, IR,
  IT, KZ, ME, RO, RU, SI, US, VN); *Tirolites spinosus* shows "PBDB lists
  this as a synonym of Tirolites cassianus — no separate occurrence
  record".
- After the fix, 1,051/2,606 species have PBDB occurrence data (was 1,188
  matched — the 45 cleared species plus 92 matched taxa with noc = 0).
  Zero PBDB taxa are shared by >1 data-bearing species (verified).
- Coincidental identical values are NOT collisions and are left alone:
  many Chinese endemics genuinely share the same small count and the same
  single country (e.g. 60+ species with noc = 2, CN only, all different
  taxa). Only shared-`pbdb_taxon_id` groups are fixed.
- The rule lives in `run_pbdb_enrichment.py`
  (`resolve_synonym_collisions`, applied in the output phase) and in
  `fix_synonym_collisions.py` (the one-off repair tool). `build-index.py`
  passes `syn` / `an` through to the hub JSONs.

## Build-time pipeline (run on a local machine, not at runtime)

In the repo: `scripts/id-hub/` (see its README). The pipeline lives with the
project so the next operator can re-run it after a new volume lands.

1. **PBDB enrichment** (`run_pbdb_enrichment.py`): for each of the 2,606
   species names, `taxa/list.json?match_name=` gives the accepted name +
   taxon id + occurrence count; then `occs/list.json?taxon_id=…&show=loc,strat`
   (global, no country filter) aggregates countries, states, formations and
   age range. Unmatched or ambiguous names go to `manual-review.json` —
   never guessed. Then synonym collisions are resolved (see above).
   Output: `pbdb-enrichment.json`, `country-index.json`,
   `manual-review.json`, `pbdb-stats.md`, `pbdb-checkpoint.json`
   (commit the checkpoint — it makes the next run incremental),
   `synonym-collisions.json`.
2. **PBDB taxon pull** (`build_pbdb_taxa.py`, NEW in V1.1): for each group,
   `taxa/list.json?base_name=<Group>&rel=all_children&rank=genus&show=attr,app,parent`
   (paged, 1,000 at a time) lists every genus; keep noc ≥ 1, drop synonym
   genera (those with an `acn` different from their name), rank by global
   noc, skip genera already in the photo archive, take the top 150
   PBDB-only genera per group; then `occs/list.json?taxon_id=…&show=loc`
   (up to 2,000 records each) aggregates full country/state counts.
   Output: `pbdb-taxa.json` (public/id/) + `pbdb-taxa-stats.md`.
   ~470 API calls, ~2 min. Re-run whenever the archive grows — genera that
   enter the archive drop out of section 2 automatically (they are skipped
   as "already in archive") and their species appear in section 1 instead.
3. **Index build** (`build-index.py`): merges `data/<group>/species.json` +
   `drillable.json` + `covers.json` + enrichment + the trait table from
   `public/id/key.json` into `public/id/<group>.json` and
   `public/id/countries.json`.
4. Re-run monthly or when a new volume lands. Brachiopod Vol. 4 (200
   species) is NOT in `data/brachiopods/species.json` yet — the hub runs
   with 599 brachiopods; re-run the pipeline after Vol. 4 is added
   (see `docs/id-classification.md` for the full update runbook).

PBDB numbers (V1.1, 2026-12-08): 1,188/2,606 species matched (45.6%) —
trilobites 459/913 (50.3%), ammonites 557/1,094 (50.9%), brachiopods
172/599 (28.7%); 1,051 have occurrence data (noc > 0). 97 countries with
≥1 occurrence. Top: China 767, United States 169, Russia 109, Canada 97,
Kazakhstan 92, India 87, United Kingdom 62 (PBDB code `UK`, not `GB`),
Pakistan 54. US coverage by group (species with PBDB data, after the
synonym fix): ammonites 59, trilobites 56, brachiopods 54 (169 total;
Texas: 9 / 1 / 11). The 1,418 unmatched names are mostly Chinese
endemics and names PBDB does not carry; they stay in the hub with no PBDB
block.

PBDB taxon pull (V1.1, 2026-12-08): genera in PBDB — ammonites 4,181
(3,706 noc ≥ 1, 2,838 valid), trilobites 4,136 (3,378 / 2,785),
brachiopods 5,484 (4,530 / 3,883). Selected top 150 PBDB-only per group:
ammonites noc cutoff 86 (top Pleydellia 619), trilobites cutoff 57 (top
Encrinurus 329), brachiopods cutoff 171 (top Leptaena 1,584). 468 API
calls, 0 errors. Genera already in the archive skipped: 104 / 75 / 90.
No genus in the pull lacks an age interval except 2 trilobites + 5
brachiopods (shown as "Age not in PBDB" if both interval and Ma are
missing). Location counts come from up to 2,000 occurrences per genus;
genera with noc > 2,000 are flagged `sm: true` (none in the current pull
— the highest noc is 1,584, so all counts are complete, not sampled).

## Test cases (verified against the built indexes, 2026-12-08, V1.1)

1. Texas + coiled + strong ribs + no keel + round whorl → top 6 includes
   3 Texas-recorded ammonites (Douvilleiceras mammillatum, Paraceltites
   elegans, Goniatites multiliratus). Section 2 shows 10 PBDB genera
   recorded in Texas, top Sphenodiscus (42 Texas records, Turonian–Danian,
   242 PBDB records). ✓
2. UK + two-valved brachiopod → 12 UK-recorded brachiopods; top matches
   Atrypa reticularis, Linoproductus cora, Eospirifer radiatus. Section 2:
   10 UK brachiopod genera, top Leptaena (1,584 PBDB records). ✓
   (Country code is `UK` — PBDB does not use `GB`.)
3. Nonsense combination → graceful fallback note, never a blank page. ✓
   (Implemented: when no species is recorded from the chosen country, the
   hub says so and shows the best overall matches.)
4. Skip-location full flow → results ranked on traits + commonness; section
   2 falls back to the most common genera worldwide (Encrinurus, Calyptaulax,
   Phacops for trilobites). ✓
5. Mobile layout → 6 shape cards, no overflow (CSS grid collapses to one
   column at ≤720px). Verify in a live browser after deploy.
6. Tirolites: *T. cassianus* shows 84 PBDB records (BA, BG, CN, …);
   *T. spinosus* shows the synonym note and 0 records — different values. ✓
7. Badge clarity: a species with no trait data (e.g. Acanthodiscus
   subradiatus) shows "Coiling, Ribs, Keel, Shell shape: not recorded for
   this genus" after a ribbed answer. (Meekoceras gracilitatis showing only
   the coiled-shell badge after a "strong ribs" answer is a *mismatch* —
   its ribs trait is "smooth" — not an unknown, and correctly earns no
   badge.) ✓
8. Detail links: all 2,606 species are drillable (`d == 1`); every section-1
   card links to its detail page. Spot-checked live: /ammonites/tirolites-
   cassianus and /species/elrathia-kingii both return the species page. ✓
9. No collisions remain: zero PBDB taxa shared by >1 data-bearing species. ✓

## Sources / licence

- Occurrence and taxon data: Paleobiology Database (PBDB), CC-BY 4.0 —
  credited on every results view, covering both sections. PBDB taxon
  records carry no prose description; section 2 shows only what PBDB
  returns.
- Photos and species data: Deep Time Studio fossil archive (see the archive
  pages for per-specimen credits).
