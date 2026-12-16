// Trilobite collection path data (Collector's Guide, v1 2026-12-15).
// Taxonomy skeleton: Adrain orders / PBDB hierarchy. Coverage counts are our
// archive's photo-documented species per order (983 total). Prices are sampled
// ranges with source type + sample size + date — never point valuations.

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
export const TRILOBITE_ORDERS: {
  order: string;
  fromMa: number;
  toMa: number;
  archiveSpecies: number;
}[] = [
  { order: "Redlichiida", fromMa: 521, toMa: 497, archiveSpecies: 104 },
  { order: "Corynexochida", fromMa: 521, toMa: 470, archiveSpecies: 146 },
  { order: "Ptychopariida", fromMa: 521, toMa: 458, archiveSpecies: 119 },
  { order: "Agnostida", fromMa: 521, toMa: 458, archiveSpecies: 123 },
  { order: "Asaphida", fromMa: 497, toMa: 444, archiveSpecies: 170 },
  { order: "Harpetida", fromMa: 497, toMa: 387, archiveSpecies: 2 },
  { order: "Phacopida", fromMa: 485, toMa: 359, archiveSpecies: 144 },
  { order: "Lichida", fromMa: 485, toMa: 387, archiveSpecies: 25 },
  { order: "Odontopleurida", fromMa: 485, toMa: 387, archiveSpecies: 23 },
  { order: "Proetida", fromMa: 485, toMa: 252, archiveSpecies: 31 },
  { order: "Trinucleida", fromMa: 485, toMa: 444, archiveSpecies: 15 },
  { order: "Olenida", fromMa: 497, toMa: 444, archiveSpecies: 21 },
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
      "Rank #1 because it is the safest first purchase in the hobby: abundant, cheap, almost never faked, and instantly recognisable. Buy this first and train your eye before spending real money.",
    stars: { representativeness: 5, rarity: 1, priceFriendliness: 5, fakeCheckEase: 5, displayAppeal: 3 },
    evidence: {
      representativeness: "Ptychopariida defines the classic Cambrian trilobite form; Elrathia is the species in every textbook.",
      rarity: "Wheeler Shale produces them by the thousands; PBDB records it widely. Common is the point — it is a starter, not a trophy.",
      priceFriendliness: "Complete pieces routinely change hands for the price of a pizza; see price band below.",
      fakeCheckEase: "Too cheap to fake profitably. Main risk is a molt or partial sold as complete — check the free cheeks and tail spine area.",
      displayAppeal: "Flat shale preservation, modest size (2–4 cm). Honest rather than dramatic.",
    },
    price: { low: 12, high: 40, typical: "~$20", source: "asking prices, eBay/PicClick listings, n≈20", sampled: "2026-12-15", note: "Complete Wheeler Shale pieces; larger and pyrite-bearing specimens ask more. Sold prices often run below asking." },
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
      "The path's starting point in deep time. Slightly harder to find complete than Elrathia, which is exactly why it is step two, not step one.",
    stars: { representativeness: 5, rarity: 2, priceFriendliness: 4, fakeCheckEase: 4, displayAppeal: 3 },
    evidence: {
      representativeness: "Olenellids are among the earliest trilobites; owning one anchors the Cambrian end of your tree.",
      rarity: "Pioche Shale material is regularly available but complete, well-prepared pieces are a minority.",
      priceFriendliness: "Affordable in small sizes; large complete specimens climb quickly.",
      fakeCheckEase: "US shale material is rarely faked; watch for restored genal spines and painted segments.",
      displayAppeal: "Long, elegant, many-segmented — reads well in a frame.",
    },
    price: { low: 20, high: 80, typical: "~$40", source: "asking prices, species-level listings, n=5", sampled: "2026-12-15", note: "Complete Pioche Shale specimens; partials ask less. Beware Moroccan replicas that lose their replica label." },
    pbdbOccurrences: "PBDB: 52 occurrence records; genus Olenellus 353.",
    fakeChecks: [
      "Genal spines (the long cheek spikes) are the first thing restored — check for filler under magnification.",
      "Segment count should be continuous; a break in segment rhythm suggests a composite.",
      "Colour should match the shale; glossy paint on the shell is a red flag.",
    ],
    alternate: { slug: "redlichia-pteroredlichia-chinensis", name: "Redlichia chinensis", note: "Chinese redlichiid, the other classic early-trilobite representative in our archive." },
    faq: [
      { q: "What is the oldest trilobite a collector can realistically buy?", a: "An olenellid such as Olenellus gilberti from Nevada — Early Cambrian, about 514 million years old, and regularly available." },
    ],
  },
  {
    slug: "agnostus-pisiformis",
    name: "Agnostus pisiformis",
    commonName: "Agnostid trilobite",
    order: "Agnostida",
    stage: 1,
    ma: 497,
    ageLabel: "Late Cambrian (Guzhangian), ~497 Ma",
    locality: "Alum Shale, Sweden",
    cover: "trilobites/agnostus-pisiformis/01.webp",
    coverSize: [288, 564],
    why: "Agnostida is the odd branch — tiny, blind, two-segmented, possibly not even true trilobites. Every complete tree needs its weird cousin.",
    rankReason:
      "Cheap, charming, and it teaches the key lesson early: not every trilobite looks like a trilobite. A perfect third purchase.",
    stars: { representativeness: 4, rarity: 2, priceFriendliness: 5, fakeCheckEase: 4, displayAppeal: 2 },
    evidence: {
      representativeness: "The agnostid body plan is unlike any other order; scientists still debate its placement.",
      rarity: "Swedish Alum Shale yields them in quantity, often several on one slab.",
      priceFriendliness: "Among the cheapest named trilobites; multi-specimen slabs are still modest.",
      fakeCheckEase: "Too small and cheap to fake; risk is mislabelled species, not forgery.",
      displayAppeal: "Millimetre-scale — needs a loupe or macro photo to appreciate.",
    },
    price: { low: 9, high: 27, typical: "~$20", source: "asking prices, thin evidence, n=2", sampled: "2026-12-15", note: "Swedish Alum Shale material, often several individuals per slab. Specialist-only and tiny — the mainstream buyable agnostid is Itagnostus interstrictus (see alternate)." },
    pbdbOccurrences: "PBDB: 25 occurrence records; genus Agnostus 108.",
    fakeChecks: [
      "Head and tail shields should be near-identical in size — that symmetry is the agnostid signature.",
      "Check the label: several Agnostus-like genera are sold under this name.",
      "Slabs with many individuals are normal for this species, not a sign of assembly.",
    ],
    alternate: { slug: "itagnostus-interstrictus", name: "Itagnostus interstrictus", note: "The agnostid dealers actually stock (often labelled Peronopsis, misspelt Perenopsis) — in our archive, same order, same lesson." },
    faq: [
      { q: "Are agnostids really trilobites?", a: "They are classified with trilobites, but their tiny two-segmented blind body is so different that some researchers place them outside the true trilobites. That debate is exactly why one belongs in a collection." },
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
      "The eye node. Once you own a phacopid you understand why trilobite eyes are famous, and New York material is honest and plentiful.",
    stars: { representativeness: 5, rarity: 2, priceFriendliness: 4, fakeCheckEase: 4, displayAppeal: 4 },
    evidence: {
      representativeness: "Phacopid eyes are the most studied visual system in the fossil record.",
      rarity: "Hamilton Group quarries produce steady supply; enrolled specimens are common.",
      priceFriendliness: "Mid-range: more than Cambrian shale pieces, far less than Moroccan showpieces.",
      fakeCheckEase: "US material, low forgery pressure; check for restored eye lenses and glued enrollment.",
      displayAppeal: "3D preservation and visible eye lenses make it a shelf piece.",
    },
    price: { low: 40, high: 250, typical: "~$100", source: "asking prices, complete specimens, n=10", sampled: "2026-12-15", note: "New York Hamilton Group material. Listings labelled Moroccan Eldredgeops are near-certain mislabelled phacopids." },
    pbdbOccurrences: "PBDB: 243 occurrence records — the best-documented node species on the path.",
    fakeChecks: [
      "Eye lenses should be individual calcite bumps, not a smooth painted dome.",
      "Enrolled specimens: the tail should meet the head naturally, without filler in the seam.",
      "Ask about restoration — Hamilton material is often repaired, which is fine if disclosed and priced in.",
    ],
    alternate: { slug: "calymene-blumenbachii", name: "Calymene blumenbachii", note: "The Silurian 'Dudley bug' from England — the first trilobite ever described, same order." },
    faq: [
      { q: "Which trilobite has the most famous eyes?", a: "Phacopids such as Eldredgeops rana, whose schizochroal eyes are made of large separate calcite lenses visible without magnification." },
    ],
  },
  {
    slug: "kootenia-yui",
    name: "Kootenia yui",
    commonName: "Corynexochid trilobite",
    order: "Corynexochida",
    stage: 2,
    ma: 515,
    ageLabel: "Early Cambrian (Stage 3), ~515 Ma",
    locality: "China (archive); Kootenia also from Utah, USA",
    cover: "trilobites/kootenia-yui/03.webp",
    coverSize: [562, 946],
    why: "Corynexochida is one of the great Cambrian radiations — 139 species in our archive alone. Kootenia is its market-facing representative.",
    rankReason:
      "Fills the second Cambrian branch. Market pieces are usually labelled Kootenia sp. from Utah; buy the genus, verify against the archive photos.",
    stars: { representativeness: 4, rarity: 3, priceFriendliness: 3, fakeCheckEase: 3, displayAppeal: 3 },
    evidence: {
      representativeness: "A major Cambrian order most collections skip — owning one completes the early tree.",
      rarity: "Complete Kootenia is much scarcer than Elrathia; most finds are partial.",
      priceFriendliness: "Complete specimens command a real premium over shale trilobites.",
      fakeCheckEase: "Composites exist because complete pieces are valuable; check segment continuity.",
      displayAppeal: "Robust, spiny pygidium — distinctive silhouette.",
    },
    price: { low: 800, high: 1400, typical: "~$1,000", source: "GENUS PROXY asking prices, Utah Kootenia spencei (specialist channels, 4/12); zero K. yui listings found", sampled: "2026-12-16", note: "No mainstream market exists for the Chinese K. yui — the commercial Kootenia is Utah K. spencei from the Spence Shale. Band is for complete Utah pieces; our archive entry is genus-level (Kootenia sp.) because clean photos do not confirm the species." },
    pbdbOccurrences: "PBDB: 5 occurrence records for K. yui; genus Kootenia 215.",
    fakeChecks: [
      "Pygidial spines are frequently restored — look for texture and colour breaks at spine bases.",
      "Check that cephalon and pygidium proportions match archive photos of the genus.",
      "A 'complete' Kootenia at Elrathia prices is a composite until proven otherwise.",
    ],
    alternate: { slug: "kootenia-sp", name: "Kootenia sp. (commercial K. spencei)", note: "The buyable proxy for this node — Utah Spence Shale material; archive entry is genus-level, photos labelled as such." },
    faq: [
      { q: "Why is Kootenia more expensive than Elrathia?", a: "Both are Cambrian, but complete Kootenia specimens are far scarcer — most finds are partial, so complete pieces carry a premium and a composite risk." },
    ],
  },
  {
    slug: "isotelus-rex",
    name: "Isotelus rex",
    commonName: "Giant asaphid",
    order: "Asaphida",
    stage: 2,
    ma: 453,
    ageLabel: "Late Ordovician (Katian), ~453 Ma",
    locality: "Manitoba, Canada",
    cover: "trilobites/isotelus-rex/02.webp",
    coverSize: [400, 569],
    why: "Asaphida produced the largest trilobites ever — Isotelus rex is the giant of the class and the Ordovician's flagship.",
    rankReason:
      "The size node — but buy the proxy, not the name: I. rex is museum-only, so this node is collected as Isotelus maximus (see alternate). You are buying scale and Ordovician dominance.",
    stars: { representativeness: 5, rarity: 4, priceFriendliness: 2, fakeCheckEase: 3, displayAppeal: 5 },
    evidence: {
      representativeness: "Asaphida is our archive's largest order (170 species) and ruled Ordovician seas.",
      rarity: "Large complete Isotelus is genuinely scarce; fragments are common, giants are not.",
      priceFriendliness: "The most expensive node in the core stage — size is priced by the centimetre.",
      fakeCheckEase: "Restoration is common on large pieces; undisclosed filler is the risk, not full fakes.",
      displayAppeal: "Nothing else on the path has this presence on a shelf.",
    },
    price: { low: 95, high: 175, typical: "~$135", source: "GENUS PROXY asking prices, Isotelus maximus/gigas/sp., 6/12 mainstream channels; no I. rex sale found (replicas $24–50 only)", sampled: "2026-12-16", note: "I. rex itself is a museum holotype with no ordinary market — do not buy this node, buy its proxy: Isotelus maximus from Ohio / Walcott-Rust, New York. Inflated giants ask far above this band." },
    pbdbOccurrences: "PBDB: 1 occurrence record for I. rex; genus Isotelus 1,145.",
    fakeChecks: [
      "Run a fingertip over the shell: filler and paint feel smoother than fossil calcite.",
      "Check the doublure (underside rim) — restored margins show as uniform colour.",
      "Ask for the restoration percentage in writing; honest dealers state it.",
    ],
    alternate: { slug: "isotelus-maximus", name: "Isotelus maximus", note: "The buyable proxy for this node — Ohio / New York material in our archive, same genus, honest price band above." },
    faq: [
      { q: "What is the largest trilobite you can buy?", a: "Isotelus species from Canada and the US Midwest are the largest regularly traded trilobites; complete giants are rare and priced accordingly." },
    ],
  },
  {
    slug: "dicranurus-monstrosus",
    name: "Dicranurus monstrosus",
    commonName: "Horned odontopleurid",
    order: "Odontopleurida",
    stage: 2,
    ma: 407,
    ageLabel: "Early Devonian (Pragian), ~407 Ma",
    locality: "Morocco (also Czech Republic)",
    cover: "trilobites/dicranurus-monstrosus/06.webp",
    coverSize: [759, 756],
    why: "Odontopleurida turned defence into sculpture — Dicranurus, with its curled head horns, is the order's icon.",
    rankReason:
      "Your first Moroccan purchase, deliberately placed after you have trained your eye on honest US material. The horns are worth it; the restoration risk is the tuition.",
    stars: { representativeness: 4, rarity: 3, priceFriendliness: 3, fakeCheckEase: 2, displayAppeal: 5 },
    evidence: {
      representativeness: "The spiny odontopleurid body plan at its most extreme.",
      rarity: "Moroccan supply is steady but truly complete, unrestored pieces are a small fraction.",
      priceFriendliness: "Mid-to-high; price tracks preparation hours and horn completeness.",
      fakeCheckEase: "Moroccan material: restored horns and composite spines are common. Buy disclosed restoration or pay for verified natural.",
      displayAppeal: "The single most sculptural trilobite most collectors will own.",
    },
    price: { low: 950, high: 1950, typical: "~$1,250", source: "asking prices, dealer listings, n=7", sampled: "2026-12-15", note: "Moroccan prepared specimens; price tracks horn completeness and preparation hours. Resin casts and composites are documented — see fake-checks." },
    pbdbOccurrences: "PBDB: 15 occurrence records; genus Dicranurus 22.",
    fakeChecks: [
      "Horns first: natural horns taper with growth lines; restored horns are smooth, uniform, often darker.",
      "UV light reveals filler and glue lines that daylight hides — ask for UV photos.",
      "Spines should emerge from the shell, not sit on it; check spine bases under magnification.",
    ],
    alternate: { slug: "selenopeltis-buchii", name: "Selenopeltis buchii", note: "Ordovician odontopleurid from Czech/UK material — same order, lower forgery pressure." },
    faq: [
      { q: "Are Moroccan trilobites fake?", a: "Most are real fossils with undisclosed restoration. The skill is not avoiding Morocco — it is pricing restoration honestly, starting with UV photos and horn inspection." },
    ],
  },
  {
    slug: "terataspis-grandis",
    name: "Terataspis grandis",
    commonName: "Giant lichid",
    order: "Lichida",
    stage: 3,
    ma: 400,
    ageLabel: "Early–Middle Devonian, ~400 Ma",
    locality: "New York / Ontario",
    cover: "trilobites/terataspis-grandis/02.webp",
    coverSize: [335, 263],
    why: "Lichida are the ornate giants of the Devonian — Terataspis is North America's legendary lichid, mostly known from fragments.",
    rankReason:
      "An advanced node: complete specimens are museum territory, so most collectors buy a fine fragment or a Moroccan lichid instead. The path is honest about that.",
    stars: { representativeness: 4, rarity: 5, priceFriendliness: 1, fakeCheckEase: 3, displayAppeal: 5 },
    evidence: {
      representativeness: "Lichid ornament — tubercles, spines, huge pygidia — peaks here.",
      rarity: "Complete Terataspis is exceptionally rare; the market is fragments and relatives.",
      priceFriendliness: "The path's most expensive node if bought complete; fragments are the realistic route.",
      fakeCheckEase: "Fragments are honest; 'complete' cheap lichids are composites.",
      displayAppeal: "Even a pygidium fragment is a display piece.",
    },
    price: { low: null, high: null, typical: "no complete specimen has ever been found", source: "zero genuine listings; replicas only ($320–499, not fossil prices)", sampled: "2026-12-15", note: "Fragments only: no complete Terataspis has ever been found, so there is no honest complete-specimen price band. Buy a genuine fragment, or collect this node as a buyable lichid relative (Arctinurus boltoni / Acanthopyge, see alternate). Any complete Terataspis offered is a replica or composite." },
    pbdbOccurrences: "PBDB: 0 species-level occurrence records (1 at genus level).",
    fakeChecks: [
      "Be suspicious of completeness: a full lichid at a fragment price is assembled.",
      "Tubercle patterns should be irregular and biological, not stamped-uniform.",
      "Matrix should match the claimed locality's rock type.",
    ],
    alternate: { slug: "arctinurus-boltoni", name: "Arctinurus boltoni", note: "The buyable lichid proxy (with Moroccan Acanthopyge) — complete specimens trade openly; in our archive with specimen photos." },
    faq: [
      { q: "Can you buy a complete Terataspis?", a: "Almost never — complete specimens are museum-grade rarities. Collectors typically buy a quality fragment or a Moroccan lichid relative." },
    ],
  },
  {
    slug: "palaeoharpes-primigenius",
    name: "Palaeoharpes primigenius",
    commonName: "Harpetid trilobite",
    order: "Harpetida",
    stage: 3,
    ma: 494,
    ageLabel: "Late Cambrian (Jiangshanian), ~494 Ma",
    locality: "Guangxi/Guizhou, China (archive)",
    cover: "trilobites/palaeoharpes-primigenius/04.webp",
    coverSize: [617, 615],
    why: "Harpetida wore a wide perforated brim like a hat — a sensory sieve unlike anything else in the class. Our archive holds just 2 harpetid species.",
    rankReason:
      "The connoisseur node: scarce in our archive and scarce on the market. Market harpetids are usually Moroccan Harpes — buy the order, not necessarily this species.",
    stars: { representativeness: 4, rarity: 4, priceFriendliness: 2, fakeCheckEase: 2, displayAppeal: 4 },
    evidence: {
      representativeness: "The brimmed harpetid head is a one-off experiment in trilobite evolution.",
      rarity: "Only 2 of our 983 archive species are harpetids — the archive mirrors market scarcity.",
      priceFriendliness: "Moroccan Harpes pieces are mid-to-high; Chinese material rarely trades openly.",
      fakeCheckEase: "Moroccan brims are frequently restored at the edges; perforations should be crisp and irregular.",
      displayAppeal: "Instantly recognisable silhouette; photographs beautifully.",
    },
    price: { low: 185, high: 425, typical: "~$300", source: "HARPETID PROXY asking prices, Moroccan Scotoharpes perradiatus, 4/12 mainstream channels; zero Palaeoharpes listings", sampled: "2026-12-16", note: "No open market for the Chinese species — the harpetid you can actually buy is Moroccan Scotoharpes perradiatus. It is not in our archive yet: no license-clean photographs exist (buy-and-photograph candidate), so verify against the Scotoharpes vetustus archive photos and check the brim." },
    pbdbOccurrences: "PBDB: 1 occurrence record; genus Palaeoharpes 3.",
    fakeChecks: [
      "Brim perforations: natural pits vary in size; drilled or moulded pits are uniform.",
      "Brim edge is the classic restoration zone — check for filler colour change.",
      "Ask whether the brim is natural, repaired, or reconstructed, and get it in writing.",
    ],
    alternate: { slug: "scotoharpes-vetustus", name: "Scotoharpes vetustus", note: "The only other harpetid in our archive — use it as the visual reference for the buyable Moroccan Scotoharpes perradiatus, which has no clean photos yet." },
    faq: [
      { q: "Why are harpetid trilobites hard to find?", a: "Harpetids were never abundant and their thin brims preserve poorly — our 983-species archive contains just two harpetid species." },
    ],
  },
  {
    slug: "aulacopleura-koninckii",
    name: "Aulacopleura koninckii",
    commonName: "Proetid trilobite",
    order: "Proetida",
    stage: 3,
    ma: 428,
    ageLabel: "Silurian (Homerian), ~428 Ma",
    locality: "Czech Republic",
    cover: "trilobites/aulacopleura-koninckii/04.webp",
    coverSize: [318, 400],
    why: "Proetida is the last order standing — the only trilobites to survive into the Permian. This node closes the tree at the extinction.",
    rankReason:
      "The finale. Czech proetids are obtainable and elegant, and owning the survivor order completes the story from Cambrian dawn to Permian end.",
    stars: { representativeness: 5, rarity: 3, priceFriendliness: 3, fakeCheckEase: 3, displayAppeal: 3 },
    evidence: {
      representativeness: "The final chapter: proetids alone crossed into the Carboniferous and Permian.",
      rarity: "Czech material trades regularly; fine complete pieces are the minority.",
      priceFriendliness: "Mid-range for quality; small specimens are accessible.",
      fakeCheckEase: "Czech preparation is generally honest; check for repaired genal angles.",
      displayAppeal: "Small, refined, classic proportions — a quiet ending piece.",
    },
    price: { low: 42, high: 70, typical: "~$54", source: "asking prices (traded as konincki), n=3", sampled: "2026-12-15", note: "Czech Barrandian material, mostly EU specialist sellers — a niche, tiny trilobite, not a mainstream listing. Buy from Czech-material specialists and expect small specimens." },
    pbdbOccurrences: "PBDB: 8 occurrence records; genus Aulacopleura 70.",
    fakeChecks: [
      "Genal angles and pygidial margin are the repair points on Czech material.",
      "Shell colour should be consistent; dark paint over repairs is the tell.",
      "Locality data matters: a named Czech locality is worth more than 'Europe'.",
    ],
    alternate: { slug: "cyphaspis-ceratophthalmus", name: "Cyphaspis ceratophthalmus", note: "Devonian proetid with stalked eyes — same order, more drama." },
    faq: [
      { q: "What was the last trilobite?", a: "Proetids were the final trilobite order, surviving until the end-Permian extinction about 252 million years ago. Aulacopleura is an accessible Silurian representative." },
    ],
  },
];

export const RANKED_NODES = [...COLLECT_NODES].sort(
  (a, b) => composite(b) - composite(a),
);

export function nodeRank(slug: string): number {
  return RANKED_NODES.findIndex((n) => n.slug === slug) + 1;
}
