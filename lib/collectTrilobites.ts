// Trilobite collection path data (Collector's Guide, v2 2026-12-16).
// v2 rebuilt after the commercial supplement: a 12-channel market audit
// (2026-12-16) found only 4 of the v1 nodes were mainstream buyable taxa;
// 70 commercial taxa were added to the archive (1,169 trilobites) and the
// path re-selected around taxa collectors can actually buy. Museum-only /
// fragment taxa (Isotelus rex, Terataspis grandis, Palaeoharpes) are
// demoted to alternates. Taxonomy skeleton: Adrain orders / PBDB hierarchy.
// Coverage counts are our archive's photo-documented species per order
// (1,169 total; 60 further species are order-uncertain and not plotted).
// Prices are sampled asking ranges with source + sample size + date —
// never point valuations, never sold prices unless labelled.

export type StarSet = {
  representativeness: number;
  rarity: number;
  priceFriendliness: number;
  fakeCheckEase: number;
  displayAppeal: number;
};

export type CollectNode = {
  slug: string; // archive species slug, also card URL slug
  name: string;
  commonName: string;
  order: string;
  stage: 1 | 2 | 3;
  ma: number; // approximate midpoint age, Ma
  ageLabel: string;
  locality: string;
  cover: string;
  coverSize: [number, number]; // native px, prevents hero upscale + layout shift
  why: string; // one-line evolutionary significance
  rankReason: string;
  stars: StarSet;
  evidence: Record<keyof StarSet, string>;
  price: {
    low: number | null;
    high: number | null;
    typical: string;
    typicalValue?: number; // numeric typical, for budget totals
    source: string; // sold / asking / proxy, with sample size
    sampled: string;
    note: string;
  };
  pbdbOccurrences: string;
  fakeChecks: string[];
  alternate: { slug: string; name: string; note: string };
  faq: { q: string; a: string }[];
};

export const STAR_WEIGHTS: Record<keyof StarSet, number> = {
  representativeness: 0.3,
  rarity: 0.15,
  priceFriendliness: 0.2,
  fakeCheckEase: 0.2,
  displayAppeal: 0.15,
};

export const STAR_LABELS: Record<keyof StarSet, string> = {
  representativeness: "Representativeness",
  rarity: "Rarity",
  priceFriendliness: "Price-friendliness",
  fakeCheckEase: "Fake-check ease",
  displayAppeal: "Display appeal",
};

export function composite(n: CollectNode): number {
  const s = n.stars;
  return (
    s.representativeness * STAR_WEIGHTS.representativeness +
    s.rarity * STAR_WEIGHTS.rarity +
    s.priceFriendliness * STAR_WEIGHTS.priceFriendliness +
    s.fakeCheckEase * STAR_WEIGHTS.fakeCheckEase +
    s.displayAppeal * STAR_WEIGHTS.displayAppeal
  );
}

// Order ranges are approximate published ranges (Ma), for the tree axis only.
// archiveSpecies recomputed on the supplemented archive (1,169 species).
export const TRILOBITE_ORDERS: {
  order: string;
  fromMa: number;
  toMa: number;
  archiveSpecies: number;
}[] = [
  { order: "Redlichiida", fromMa: 521, toMa: 497, archiveSpecies: 124 },
  { order: "Corynexochida", fromMa: 521, toMa: 470, archiveSpecies: 170 },
  { order: "Ptychopariida", fromMa: 521, toMa: 458, archiveSpecies: 129 },
  { order: "Agnostida", fromMa: 521, toMa: 458, archiveSpecies: 139 },
  { order: "Asaphida", fromMa: 497, toMa: 444, archiveSpecies: 221 },
  { order: "Harpetida", fromMa: 497, toMa: 387, archiveSpecies: 4 },
  { order: "Phacopida", fromMa: 485, toMa: 359, archiveSpecies: 169 },
  { order: "Lichida", fromMa: 485, toMa: 387, archiveSpecies: 35 },
  { order: "Odontopleurida", fromMa: 485, toMa: 387, archiveSpecies: 28 },
  { order: "Proetida", fromMa: 485, toMa: 252, archiveSpecies: 39 },
  { order: "Trinucleida", fromMa: 485, toMa: 444, archiveSpecies: 22 },
  { order: "Olenida", fromMa: 497, toMa: 444, archiveSpecies: 23 },
];

export const COLLECT_NODES: CollectNode[] = [
  {
    slug: "elrathia-kingii",
    name: "Elrathia kingii",
    commonName: "Utah Elrathia",
    order: "Ptychopariida",
    stage: 1,
    ma: 507,
    ageLabel: "Middle Cambrian (Drumian), ~507 Ma",
    locality: "Wheeler Shale, Utah, USA",
    cover: "trilobites/elrathia-kingii/06.webp",
    coverSize: [450, 467],
    why: "The textbook Cambrian trilobite — Ptychopariida is the archetypal early trilobite body plan, and Elrathia is its most available ambassador.",
    rankReason:
      "Rank #1, unchanged in v2: the market audit found it in 10 of 12 mainstream channels, the most buyable trilobite there is. Safest first purchase in the hobby — abundant, cheap, almost never faked.",
    stars: { representativeness: 5, rarity: 1, priceFriendliness: 5, fakeCheckEase: 5, displayAppeal: 3 },
    evidence: {
      representativeness: "Ptychopariida defines the classic Cambrian trilobite form; Elrathia is the species in every textbook.",
      rarity: "Wheeler Shale produces them by the thousands; channel presence 10/12 in our 2026-12-16 market audit. Common is the point — it is a starter, not a trophy.",
      priceFriendliness: "Complete pieces routinely ask the price of a pizza; wholesale lots run ~$4.50. See price band below.",
      fakeCheckEase: "Too cheap to fake profitably. Main risk is a molt or partial sold as complete — check the free cheeks and tail spine area.",
      displayAppeal: "Flat shale preservation, modest size (2–4 cm). Honest rather than dramatic.",
    },
    price: { low: 12, high: 40, typical: "~$20", typicalValue: 20, source: "asking prices, eBay/PicClick listings, n≈20; audit band $5–90 incl. premium pieces, presence 10/12 channels", sampled: "2026-12-15/16", note: "Complete Wheeler Shale pieces; larger and pyrite-bearing specimens ask more. Sold prices often run below asking." },
    pbdbOccurrences: "PBDB: 10 occurrence records (as Elrathia kingi); genus 73. Geological abundance in Utah shale is far higher than PBDB sampling suggests.",
    fakeChecks: [
      "Count the parts: cephalon, thorax segments and pygidium should be one continuous shell, not assembled from molts.",
      "Look for paint or ink darkening the shell outline — natural Elrathia is a flat dark film on pale shale.",
      "Check the matrix edges: a glued-on specimen sits on a differently coloured shale patch.",
    ],
    alternate: { slug: "triarthrus-eatoni", name: "Triarthrus eatoni", note: "Ordovician ptychopariid from New York, sometimes with legs preserved — pricier, same order." },
    faq: [
      { q: "What should a beginner buy as a first trilobite?", a: "Elrathia kingii from Utah. It is abundant, inexpensive, almost never faked, and represents the classic Cambrian trilobite body plan." },
      { q: "How much does an Elrathia kingii cost?", a: "See the sampled price band on this page — complete specimens are among the cheapest trilobites on the market, with size and pyrite inclusions moving the price." },
    ],
  },
  {
    slug: "itagnostus-interstrictus",
    name: "Itagnostus interstrictus",
    commonName: "Agnostid trilobite",
    order: "Agnostida",
    stage: 1,
    ma: 505,
    ageLabel: "Middle Cambrian (Drumian), ~505 Ma",
    locality: "Wheeler Shale, Utah, USA",
    cover: "trilobites/itagnostus-interstrictus/06.webp",
    coverSize: [807, 429],
    why: "Agnostida is the odd branch — tiny, blind, two-segmented, possibly not even true trilobites. Every complete tree needs its weird cousin.",
    rankReason:
      "New in v2, replacing Agnostus pisiformis: dealers actually stock this agnostid (usually labelled Peronopsis, often misspelt Perenopsis), from the same Utah shale as your Elrathia. Cheap, charming, and it teaches the key lesson early — not every trilobite looks like a trilobite.",
    stars: { representativeness: 4, rarity: 2, priceFriendliness: 5, fakeCheckEase: 4, displayAppeal: 2 },
    evidence: {
      representativeness: "The agnostid body plan is unlike any other order; scientists still debate its placement.",
      rarity: "Wheeler Shale yields them steadily, often several on one slab; single-specimen listings are routine.",
      priceFriendliness: "Singles ask under $40; multi-specimen groups are the upsell, not a necessity.",
      fakeCheckEase: "Too small and cheap to fake; risk is the label — Peronopsis / Perenopsis / Itagnostus are the same animal in trade usage.",
      displayAppeal: "Millimetre-to-centimetre scale — needs a loupe or macro photo to appreciate.",
    },
    price: { low: 18, high: 35, typical: "~$30", typicalValue: 30, source: "asking prices, US dealer listings (labelled Peronopsis), n≈8 singles", sampled: "2026-12-16", note: "Single Wheeler Shale specimens; groups of 9–14 ask $95–125. The v1 node Agnostus pisiformis is specialist-only by comparison — see alternate." },
    pbdbOccurrences: "PBDB: 32 occurrence records.",
    fakeChecks: [
      "Head and tail shields should be near-identical in size — that symmetry is the agnostid signature.",
      "Check the label: Peronopsis and the misspelling Perenopsis both mean this species in dealer usage.",
      "Slabs with many individuals are normal for this species, not a sign of assembly.",
    ],
    alternate: { slug: "agnostus-pisiformis", name: "Agnostus pisiformis", note: "The v1 node — Swedish Alum Shale classic, but specialist-only and tiny; buy it second, not first." },
    faq: [
      { q: "Are agnostids really trilobites?", a: "They are classified with trilobites, but their tiny two-segmented blind body is so different that some researchers place them outside the true trilobites. That debate is exactly why one belongs in a collection." },
      { q: "Why is it sold as Peronopsis?", a: "Peronopsis interstricta is the older name; dealers still use it (and the misspelling Perenopsis). The current name is Itagnostus interstrictus." },
    ],
  },
  {
    slug: "gerastos-granulosus",
    name: "Gerastos granulosus",
    commonName: "Moroccan proetid",
    order: "Proetida",
    stage: 1,
    ma: 390,
    ageLabel: "Middle Devonian (Eifelian), ~390 Ma",
    locality: "Morocco (also Germany)",
    cover: "trilobites/gerastos-granulosus/01.webp",
    coverSize: [976, 702],
    why: "Proetida is the last order standing — the only trilobites to survive into the Permian. Gerastos is the proetid the market actually sells, in bulk.",
    rankReason:
      "New in v2, replacing the specialist Czech Aulacopleura: channel presence 8/12 and a $7–45 band make this the cheapest way onto the survivor branch — and your first, low-stakes lesson in Moroccan material before the expensive nodes.",
    stars: { representativeness: 4, rarity: 1, priceFriendliness: 5, fakeCheckEase: 3, displayAppeal: 3 },
    evidence: {
      representativeness: "The final chapter of the class: proetids alone crossed into the Carboniferous and Permian; Gerastos is their Devonian market face.",
      rarity: "Bulk Moroccan supply — one channel listed grade-B pieces by the hundreds. PBDB records (3) reflect taxonomy, not supply.",
      priceFriendliness: "Among the cheapest named trilobites anywhere; grade-C pieces ask single digits.",
      fakeCheckEase: "Moroccan bulk material: enrolled pieces can hide repair and the species label is often optimistic. Low price caps the damage — that is the training value.",
      displayAppeal: "Small, neat, often enrolled into a ball — a tidy shelf piece.",
    },
    price: { low: 7, high: 45, typical: "~$20", typicalValue: 20, source: "asking prices, 12-channel audit, presence 8/12 (grade C $7, grade B $15 in bulk, retail to $45)", sampled: "2026-12-16", note: "Moroccan Devonian material. Pay the top of the band only for a prepared, unenrolled, locality-labelled piece." },
    pbdbOccurrences: "PBDB: 3 occurrence records — a taxonomy artefact; market supply is bulk.",
    fakeChecks: [
      "Enrolled balls hide the underside: ask for a photo showing the seam where head meets tail.",
      "Granulation should be irregular and biological; uniform stamped texture suggests a cast.",
      "Treat the species epithet as genus-level unless the seller gives a named Moroccan locality.",
    ],
    alternate: { slug: "ditomopyge-scitula", name: "Ditomopyge scitula", note: "Carboniferous proetid from Kansas/Texas — the true 'last trilobites' story ($15–75 complete, mostly $5 pygidia); in our archive since the supplement." },
    faq: [
      { q: "What was the last trilobite?", a: "Proetids were the final trilobite order, surviving until the end-Permian extinction about 252 million years ago. Gerastos is an accessible Devonian representative; Ditomopyge carries the story into the Carboniferous." },
    ],
  },
  {
    slug: "olenellus-gilberti",
    name: "Olenellus gilberti",
    commonName: "Olenellid trilobite",
    order: "Redlichiida",
    stage: 1,
    ma: 514,
    ageLabel: "Early Cambrian (Stage 4), ~514 Ma",
    locality: "Pioche Shale, Nevada, USA",
    cover: "trilobites/olenellus-gilberti/04.webp",
    coverSize: [324, 515],
    why: "Redlichiida is where the trilobite story starts — Olenellus shows the primitive, many-segmented body before trilobites diversified.",
    rankReason:
      "Kept from v1: a true market taxon (presence 5/12) and the path's starting point in deep time. Slightly harder to find complete than Elrathia, which is exactly why it is not step one.",
    stars: { representativeness: 5, rarity: 2, priceFriendliness: 4, fakeCheckEase: 4, displayAppeal: 3 },
    evidence: {
      representativeness: "Olenellids are among the earliest trilobites; owning one anchors the Cambrian end of your tree.",
      rarity: "Pioche Shale material is regularly available but complete, well-prepared pieces are a minority.",
      priceFriendliness: "Affordable in small sizes (€18–38 in EU shops); large complete US specimens climb to several hundred.",
      fakeCheckEase: "US shale material is rarely faked; watch for restored genal spines and painted segments.",
      displayAppeal: "Long, elegant, many-segmented — reads well in a frame.",
    },
    price: { low: 20, high: 80, typical: "~$40", typicalValue: 40, source: "asking prices, species-level listings, n=5; audit: €18–38 small, $79–599 fine, presence 5/12", sampled: "2026-12-15/16", note: "Complete small Pioche Shale specimens; partials ask less, fine large pieces far more. Beware Moroccan replicas that lose their replica label." },
    pbdbOccurrences: "PBDB: 52 occurrence records; genus Olenellus 353.",
    fakeChecks: [
      "Genal spines (the long cheek spikes) are the first thing restored — check for filler under magnification.",
      "Segment count should be continuous; a break in segment rhythm suggests a composite.",
      "Colour should match the shale; glossy paint on the shell is a red flag.",
    ],
    alternate: { slug: "acadoparadoxides-briareus", name: "Acadoparadoxides briareus", note: "The giant Moroccan redlichiid (presence 7/12, $895–6,414) — same order, opposite end of the budget; composite/forgery risk is high, buy only with restoration stated." },
    faq: [
      { q: "What is the oldest trilobite a collector can realistically buy?", a: "An olenellid such as Olenellus gilberti from Nevada — Early Cambrian, about 514 million years old, and regularly available." },
    ],
  },
  {
    slug: "flexicalymene-retrorsa",
    name: "Flexicalymene retrorsa",
    commonName: "Ohio calymenid",
    order: "Phacopida",
    stage: 2,
    ma: 448,
    ageLabel: "Late Ordovician (Katian), ~448 Ma",
    locality: "Mt Orab / Cincinnati area, Ohio, USA",
    cover: "trilobites/flexicalymene-retrorsa/01.webp",
    coverSize: [1024, 702],
    why: "Calymenids are the Ordovician workhorses of Phacopida — Flexicalymene, famous for enrolling into a ball, is the American classic.",
    rankReason:
      "New in v2 from the supplement: presence 8/12, honest Ohio material, and the enrolled posture every beginner wants. It takes the Ordovician phacopid slot so Eldredgeops can carry the Devonian one — Phacopida is the market's centre of gravity and earns two nodes.",
    stars: { representativeness: 4, rarity: 2, priceFriendliness: 4, fakeCheckEase: 4, displayAppeal: 4 },
    evidence: {
      representativeness: "The calymenid body plan dominates Ordovician shelves; enrollment behaviour is best seen here.",
      rarity: "Ohio quarries supply steadily; enrolled complete pieces are common, outstretched fine pieces scarcer.",
      priceFriendliness: "Ohio pieces ask $19–55 on the big channel; named-species retail reaches $180.",
      fakeCheckEase: "US material, low forgery pressure — the trap is Moroccan Diacalymene/Colpocoryphe mislabelled Flexicalymene, and F. meeki conflated with F. retrorsa.",
      displayAppeal: "Enrolled balls and 3D Ohio preservation display beautifully.",
    },
    price: { low: 15, high: 180, typical: "~$55", typicalValue: 55, source: "asking prices, 12-channel audit, presence 8/12 (Ohio $19–55; Etsy F. retrorsa $80–180, F. meeki $56–75)", sampled: "2026-12-16", note: "Mt Orab, Ohio material. A cheap 'Flexicalymene' from Morocco is almost certainly Diacalymene or Colpocoryphe — a different, also buyable, animal." },
    pbdbOccurrences: "PBDB: 11 occurrence records.",
    fakeChecks: [
      "Locality first: genuine F. retrorsa is Ohio Ordovician; Moroccan nodules under this name are mislabelled calymenids.",
      "Enrolled specimens: the tail should meet the head naturally, without filler in the seam.",
      "F. retrorsa vs F. meeki are conflated in listings — compare against archive photos before paying species-level money.",
    ],
    alternate: { slug: "diacalymene-ouzregui", name: "Diacalymene ouzregui", note: "The Moroccan Ordovician calymenid actually inside most cheap 'Flexicalymene/Calymene' nodules (presence 7/12, $25–89) — buy it under its real name." },
    faq: [
      { q: "Why do Flexicalymene trilobites roll into a ball?", a: "Enrollment was defence — tucking the soft underside inside the shell, like a modern pill bug. Ohio Flexicalymene is the classic enrolled trilobite." },
    ],
  },
  {
    slug: "asaphus-expansus",
    name: "Asaphus expansus",
    commonName: "Russian asaphid",
    order: "Asaphida",
    stage: 2,
    ma: 465,
    ageLabel: "Middle Ordovician (Floian–Darriwilian), ~465 Ma",
    locality: "St Petersburg region, Russia (commercial material)",
    cover: "trilobites/asaphus-expansus/02.webp",
    coverSize: [1024, 768],
    why: "Asaphida is our archive's largest order (221 species) and ruled Ordovician seas — Asaphus is its smooth, streamlined flagship.",
    rankReason:
      "New in v2, replacing museum-only Isotelus rex as the asaphid node: presence 7/12 at $25–99, so the Ordovician giant branch is collectable at starter money. Isotelus maximus and the rex story move to the alternate.",
    stars: { representativeness: 5, rarity: 2, priceFriendliness: 4, fakeCheckEase: 3, displayAppeal: 4 },
    evidence: {
      representativeness: "Asaphids are the Ordovician success story; A. expansus is the species Russian quarries made famous.",
      rarity: "Steady Russian supply; bargain enrolled pieces $25–59, stalk-eyed relatives carry the premium.",
      priceFriendliness: "Ordinary specimens stay under $100 — remarkable for an asaphid.",
      fakeCheckEase: "Russian preparation is skilled: restored margins and stalk-eye repairs must be disclosed; ask, and price accordingly.",
      displayAppeal: "Smooth, glossy, streamlined — unlike any Cambrian shale piece.",
    },
    price: { low: 25, high: 99, typical: "~$50", typicalValue: 50, source: "asking prices, 12-channel audit, presence 7/12 (stalk-eyed Asaphus spp. $295–495 excluded)", sampled: "2026-12-16", note: "St Petersburg commercial material; PBDB distribution Sweden, Russia, Latvia, China. The famous stalk-eyed species (A. kowalewskii and kin) are a separate, pricier purchase." },
    pbdbOccurrences: "PBDB: 22 occurrence records (Sweden, Russia, Latvia, China).",
    fakeChecks: [
      "Run a fingertip over the shell: filler and paint feel smoother than fossil calcite.",
      "Check the doublure (underside rim) — restored margins show as uniform colour.",
      "Ask for the restoration percentage in writing; honest Russian dealers state it.",
    ],
    alternate: { slug: "isotelus-maximus", name: "Isotelus maximus", note: "The giant-asaphid upgrade ($95–175, presence 6/12) — and the honest way to collect the Isotelus rex node from v1: rex itself is a museum holotype, replicas only." },
    faq: [
      { q: "Can you buy an Isotelus rex?", a: "No — it is a museum holotype with no ordinary market, only replicas. Collect the branch as Asaphus expansus or Isotelus maximus instead." },
    ],
  },
  {
    slug: "eldredgeops-rana",
    name: "Eldredgeops rana",
    commonName: "Devonian phacopid",
    order: "Phacopida",
    stage: 2,
    ma: 388,
    ageLabel: "Middle Devonian (Givetian), ~388 Ma",
    locality: "Hamilton Group, New York, USA",
    cover: "trilobites/eldredgeops-rana/06.webp",
    coverSize: [327, 484],
    why: "Phacopida gave trilobites their famous schizochroal eyes — big calcite lenses you can see with the naked eye. Eldredgeops is the accessible classic.",
    rankReason:
      "Kept from v1 and now rank #2: presence 9/12, the eye node, and honest New York material. The Moroccan 'Phacops' complex is its wilder cousin — see the alternate before buying either.",
    stars: { representativeness: 5, rarity: 2, priceFriendliness: 4, fakeCheckEase: 4, displayAppeal: 4 },
    evidence: {
      representativeness: "Phacopid eyes are the most studied visual system in the fossil record.",
      rarity: "Hamilton Group quarries produce steady supply; enrolled specimens are common.",
      priceFriendliness: "Mid-range: more than Cambrian shale pieces, far less than Moroccan showpieces.",
      fakeCheckEase: "US material, low forgery pressure; check for restored eye lenses and glued enrollment. Listings claiming Moroccan Eldredgeops are mislabelled phacopids.",
      displayAppeal: "3D preservation and visible eye lenses make it a shelf piece.",
    },
    price: { low: 40, high: 250, typical: "~$100", typicalValue: 100, source: "asking prices, complete specimens, n=10; audit band $10–250, presence 9/12", sampled: "2026-12-15/16", note: "New York Hamilton Group material, also sold under the old name Phacops rana." },
    pbdbOccurrences: "PBDB: 243 occurrence records — the best-documented node species on the path.",
    fakeChecks: [
      "Eye lenses should be individual calcite bumps, not a smooth painted dome.",
      "Enrolled specimens: the tail should meet the head naturally, without filler in the seam.",
      "Ask about restoration — Hamilton material is often repaired, which is fine if disclosed and priced in.",
    ],
    alternate: { slug: "phacops-sp", name: "Phacops sp. (Moroccan complex)", note: "The market's #3 label (presence 9/12, $3–245) — a wastebasket covering Morocops, Austerops, Barrandeops and Pedinopariops. Buy the specimen, not the label; our archive page teaches the complex." },
    faq: [
      { q: "Which trilobite has the most famous eyes?", a: "Phacopids such as Eldredgeops rana, whose schizochroal eyes are made of large separate calcite lenses visible without magnification." },
    ],
  },
  {
    slug: "kootenia-sp",
    name: "Kootenia sp.",
    commonName: "Corynexochid trilobite",
    order: "Corynexochida",
    stage: 2,
    ma: 507,
    ageLabel: "Early–Middle Cambrian (Stage 4–Wuliuan), ~507 Ma",
    locality: "Spence Shale, Utah, USA (commercial K. spencei)",
    cover: "trilobites/kootenia-sp/01.webp",
    coverSize: [768, 1024],
    why: "Corynexochida is one of the great Cambrian radiations — 170 species in our archive alone. Kootenia is its market-facing representative.",
    rankReason:
      "Rebuilt in v2 around the buyable animal: the v1 node Kootenia yui has no mainstream market, so the node is now the genus as actually sold — Utah K. spencei. Archive entry is genus-level because clean photos do not confirm the species, and the card says so.",
    stars: { representativeness: 4, rarity: 3, priceFriendliness: 2, fakeCheckEase: 3, displayAppeal: 4 },
    evidence: {
      representativeness: "A major Cambrian order most collections skip — owning one completes the early tree.",
      rarity: "Complete Kootenia is much scarcer than Elrathia; most finds are partial, specialist channels only (presence 4/12).",
      priceFriendliness: "Complete Utah pieces ask high hundreds to low thousands — the core stage's expensive node.",
      fakeCheckEase: "Composites exist because complete pieces are valuable; check segment continuity and spine bases.",
      displayAppeal: "Robust, spiny pygidium — distinctive silhouette.",
    },
    price: { low: 800, high: 1400, typical: "~$1,000", typicalValue: 1000, source: "asking prices, Utah Kootenia spencei specialist channels, presence 4/12; zero K. yui listings found", sampled: "2026-12-16", note: "Complete Spence Shale pieces. Partials ask far less and are the honest budget route onto this branch." },
    pbdbOccurrences: "PBDB: genus Kootenia 215 occurrence records; K. spencei 3.",
    fakeChecks: [
      "Pygidial spines are frequently restored — look for texture and colour breaks at spine bases.",
      "Check that cephalon and pygidium proportions match archive photos of the genus.",
      "A 'complete' Kootenia at Elrathia prices is a composite until proven otherwise.",
    ],
    alternate: { slug: "illaenus-sp", name: "Illaenus sp.", note: "The affordable corynexochid: Russian Illaenus (commercial I. dalmani, presence 6/12, $19–99) — Ordovician, smooth, enrolled bargains." },
    faq: [
      { q: "Why is Kootenia more expensive than Elrathia?", a: "Both are Cambrian, but complete Kootenia specimens are far scarcer — most finds are partial, so complete pieces carry a premium and a composite risk." },
    ],
  },
  {
    slug: "dicranurus-monstrosus",
    name: "Dicranurus monstrosus",
    commonName: "Horned odontopleurid",
    order: "Odontopleurida",
    stage: 3,
    ma: 407,
    ageLabel: "Early Devonian (Pragian), ~407 Ma",
    locality: "Morocco (also Czech Republic)",
    cover: "trilobites/dicranurus-monstrosus/06.webp",
    coverSize: [759, 756],
    why: "Odontopleurida turned defence into sculpture — Dicranurus, with its curled head horns, is the order's icon.",
    rankReason:
      "Kept from v1 — a true market taxon (presence 7/12) — but rescored honestly in v2: at $950–1,950 with Moroccan restoration risk it ranks last on value, first on sculpture. Buy it after your eye is trained, not before.",
    stars: { representativeness: 4, rarity: 3, priceFriendliness: 2, fakeCheckEase: 2, displayAppeal: 5 },
    evidence: {
      representativeness: "The spiny odontopleurid body plan at its most extreme.",
      rarity: "Moroccan supply is steady but truly complete, unrestored pieces are a small fraction.",
      priceFriendliness: "Four figures for a good one; price tracks preparation hours and horn completeness.",
      fakeCheckEase: "Moroccan material: restored horns and composite spines are common. Buy disclosed restoration or pay for verified natural.",
      displayAppeal: "The single most sculptural trilobite most collectors will own.",
    },
    price: { low: 950, high: 1950, typical: "~$1,250", typicalValue: 1250, source: "asking prices, dealer listings, n=7; audit band $1,250–2,750, presence 7/12", sampled: "2026-12-15/16", note: "Moroccan prepared specimens. Resin casts and composites are documented — see fake-checks." },
    pbdbOccurrences: "PBDB: 15 occurrence records; genus Dicranurus 22.",
    fakeChecks: [
      "Horns first: natural horns taper with growth lines; restored horns are smooth, uniform, often darker.",
      "UV light reveals filler and glue lines that daylight hides — ask for UV photos.",
      "Spines should emerge from the shell, not sit on it; check spine bases under magnification.",
    ],
    alternate: { slug: "walliserops-trifurcatus", name: "Walliserops trifurcatus", note: "The trident-headed Moroccan phacopid (presence 6/12, $750–1,450) — same showpiece budget, same restoration discipline." },
    faq: [
      { q: "Are Moroccan trilobites fake?", a: "Most are real fossils with undisclosed restoration. The skill is not avoiding Morocco — it is pricing restoration honestly, starting with UV photos and horn inspection." },
    ],
  },
  {
    slug: "arctinurus-boltoni",
    name: "Arctinurus boltoni",
    commonName: "Silurian lichid",
    order: "Lichida",
    stage: 3,
    ma: 428,
    ageLabel: "Silurian (Sheinwoodian–Ludfordian), ~428 Ma",
    locality: "Rochester Shale, New York, USA",
    cover: "trilobites/arctinurus-boltoni/01.webp",
    coverSize: [1024, 881],
    why: "Lichida are the ornate giants of the Devonian — Arctinurus is the Silurian lichid you can actually buy, from the famous Rochester Shale.",
    rankReason:
      "New in v2, replacing Terataspis grandis (no complete specimen has ever been found — it stays as the alternate's cautionary tale). Arctinurus trades openly: partials in the hundreds, complete pieces at auction.",
    stars: { representativeness: 4, rarity: 4, priceFriendliness: 2, fakeCheckEase: 3, displayAppeal: 5 },
    evidence: {
      representativeness: "Lichid ornament — tubercles, spines, huge pygidia — on a buyable Silurian species.",
      rarity: "Rochester Shale quarry material is finite; complete specimens are auction-grade (presence 4/12).",
      priceFriendliness: "Partials ask $250–406; complete pieces have auctioned at $1,586–4,500.",
      fakeCheckEase: "US material, but 'complete' cheap lichids are composites; tubercle patterns should be irregular and biological.",
      displayAppeal: "Even a pygidium fragment is a display piece; a complete one stops a room.",
    },
    price: { low: 250, high: 406, typical: "~$330 (partial)", typicalValue: 330, source: "asking prices for partial specimens, 12-channel audit, presence 4/12; complete auction results $1,586–4,500", sampled: "2026-12-16", note: "Band is for partial Rochester Shale specimens — the realistic purchase. Budget four figures for complete, and verify completeness in person or by UV." },
    pbdbOccurrences: "PBDB: 7 occurrence records.",
    fakeChecks: [
      "Be suspicious of completeness: a full lichid at a fragment price is assembled.",
      "Tubercle patterns should be irregular and biological, not stamped-uniform.",
      "Matrix should match Rochester Shale; ask for UV photos on any 'complete' claim.",
    ],
    alternate: { slug: "terataspis-grandis", name: "Terataspis grandis", note: "The v1 node, demoted honestly: fragments only, no complete specimen has ever been found, replicas $320–499 are not fossils. Admire it in the archive; collect the branch as Arctinurus." },
    faq: [
      { q: "Can you buy a complete Terataspis?", a: "Almost never — no complete specimen has ever been found. Collectors buy a quality fragment, or a buyable lichid relative such as Arctinurus boltoni." },
    ],
  },
];

export const RANKED_NODES = [...COLLECT_NODES].sort(
  (a, b) => composite(b) - composite(a),
);

export function nodeRank(slug: string): number {
  return RANKED_NODES.findIndex((n) => n.slug === slug) + 1;
}
