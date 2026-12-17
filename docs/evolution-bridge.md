# Evolution Bridge + Taxonomy Staircase — Design Record (2026-12-17)

## Origin: trilobite.me investigation

- trilobite.me (registered 2010) classified trilobites by order→suborder→superfamily→family→genus, each node linking eBay listings via affiliate /go/ redirects. Homepage/about still live; all /for-sale/* pages return 503 (eBay-scanning backend dead, Bluehost shared hosting).
- Traffic: no credible daily figures. Public estimates negligible (StatShow ~30 visitors/month = model floor; SimilarWeb shows nothing, i.e. <5,000/month). Only homepage/about/~6 FAQ indexed; ~5,000 category pages never indexed. Lesson: taxonomy shell + eBay wall without content does not rank.
- Content: no own photo library; category pages were eBay seller-image hotlinks + child navigation. Copy lived on homepage (~4,400 words) + FAQ. Monetization was eBay affiliate only.
- Full reports: ~/workspace/trilobite-me-archive/tree.md, traffic-and-content.md, alignment-report.md.

## Taxonomy tree source

- NOT trilobite.me proprietary: its tree matches Sam Gon's trilobite genus list (trilobites.info), sourced from Jell & Adrain 2003, Treatise on Invertebrate Paleontology (Trilobita), Gon 2010 revision. Taxonomic facts are public; we use the structure with our own copy and cite the source. Do not copy Gon's annotations verbatim.
- Scale: 10 orders (IDs 21–30 on trilobite.me), 18 suborders, 32 superfamilies, 179 families, 5,058 genus names (incl. synonyms/subgenera, not valid genera). Odontopleurida is an empty shell order; Odontopleurina sits under Lichida.
- Tree JSON in repo: data/taxonomy/trilobite-tree.json (5,297 entries).
- Wayback has no /for-sale/* snapshots; 2016 old-format snapshots verified the tree against Gon's list. 2019 redesign changes unprovable — inferred layer is labeled in tree.md.

## User's core insight (2026-12-17)

The exclusive asset is not the tree but the relationships between points combined with real photos: given a trilobite, what did its relatives look like before/after, verifiable side-by-side. No paleontology site combines taxonomy + epoch relatives + specimen photos. Generalized (not claimed direct ancestry): same-family representatives across epochs.

## Alignment stats (983 archive taxa)

- 929/983 (94.5%) genera match the tree; 54 unmatched (mostly Chinese endemic new genera post-Gon 2010, a few suspected spelling issues) — module skipped gracefully.
- Age distribution: Cambrian 557, Ordovician 247, Silurian 88, Devonian 64, Carboniferous 5, Permian 2, no age 20. Epoch-level (Early/Middle/Late) windows required; period-level windows cover only 35%.
- 117/179 families represented. 51 family disagreements between site classification and tree — tree wins for bridge/staircase.
- Site order names outside tree (Olenida/Trinucleida/Odontopleurida/Order Uncertain, 119 records) resolve via genus→tree chain where matched.

## Final design (user-approved via demo v1–v6)

Split layout, English only, no counts anywhere:
1. **Taxonomy staircase** directly under species title: Order widest at top, each rank narrower and indented further right, right edges aligned, elbow connectors, small font, compact (not key content). Species row highlighted.
2. **Evolution bridge** at bottom, after data fields, before Related: title "How <Family> evolve" (superfamily named only when family unusable). Max 4 cards incl. itself. Labels Even before / Before / ★ This species / After / Even after, placed dynamically by the species' position. Cards show ONLY species name + epoch name (e.g. Middle Cambrian).
3. Representatives: same family only; superfamily fallback only when family has no usable epoch spread in archive; never pad with other families/orders; epoch-precise ages only ("(?)" / period-only excluded — 28 such records); selected by archive photo count; honest gaps (missing Even after stays missing).
4. Umami event `bridge_click` on representative card links.

## Implementation (2026-12-17)

- Generator: scripts/generate_trilobite_bridge.py → data/trilobites/bridge.json (precomputed, static).
- Components: app/components/TaxonomyBridge.tsx (TaxonomyStaircase + EvolutionBridge), lib/trilobiteBridge.ts, CSS in styles/globals.css (dark-theme adapted), wired in app/species/[slug]/page.tsx.
- Coverage: staircase 929/983 pages; bridge 705/983 (543 family-level, 162 superfamily-level); 224 matched pages no bridge (no epoch spread / imprecise age); 54 unmatched no module. Card counts: 2 cards 337, 3 cards 194, 4 cards 174.
- Verified examples match demo v6 exactly: Eldredgeops rana (Phacopidae: Acernaspis Early Silurian → Plagiolaria Early Devonian → self Middle Devonian → Omegops Late Devonian); Elrathia kingii (superfamily Ptychoparioidea because Alokistocaridae is all Middle Cambrian in archive).

## Future layers (not yet built)

- Order/family hub pages (SEO layer 1), genus pages for photo/market genera only — never 5,058 thin pages (trilobite.me failure mode).
- Premium literature-backed evolution lines (e.g. Phacopida, Chatterton et al. 1990) for collect nodes, labeled as literature-supported, separate from generalized bridge.
- eBay search links on bridge/collect cards (affiliate later; content first).
- Data fixes: 49 unmatched genera mapping, 20 no-age PBDB fill, spelling checks (Aulacoplew, Gravlealymene etc.).
