// Ammonite collection path data (Collector's Guide, v1 2026-12-16).
// Skeleton: ammonoid orders/suborders (PBDB hierarchy). Coverage labels are
// archive species counts by geological interval (age-field counts over our
// 1,130 archived ammonites), because most legacy archive records carry
// order "Ammonoidea" unverified — the label says so rather than faking
// per-branch taxonomy counts. Prices are sampled asking ranges with source
// type + sample/channel count + date — never point valuations. GBP/EUR
// asking prices converted at ~£1=$1.27 / €1=$1.08 and labelled converted.

import {
  composite,
  STAR_LABELS,
  STAR_WEIGHTS,
  type CollectNode,
  type StarSet,
} from "./collectTrilobites";

export { composite, STAR_LABELS, STAR_WEIGHTS };
export type { CollectNode, StarSet };

export const AMMONITE_BRANCHES: {
  branch: string;
  fromMa: number;
  toMa: number;
  coverage: string;
}[] = [
  { branch: "Agoniatitida", fromMa: 407, toMa: 382, coverage: "68 Devonian spp. in archive" },
  { branch: "Goniatitida", fromMa: 390, toMa: 252, coverage: "389 Carboniferous–Permian spp." },
  { branch: "Clymeniida", fromMa: 372, toMa: 359, coverage: "within Devonian count above" },
  { branch: "Ceratitida", fromMa: 252, toMa: 201, coverage: "322 Triassic spp. in archive" },
  { branch: "Phylloceratina", fromMa: 201, toMa: 66, coverage: "222 Jurassic–Cretaceous spp." },
  { branch: "Lytoceratina", fromMa: 201, toMa: 66, coverage: "222 Jurassic–Cretaceous spp." },
  { branch: "Ammonitina · Eoderoceratidae", fromMa: 201, toMa: 174, coverage: "115 Jurassic spp. in archive" },
  { branch: "Ammonitina · Hildoceratoidea", fromMa: 193, toMa: 170, coverage: "115 Jurassic spp. in archive" },
  { branch: "Ammonitina · Perisphinctoidea", fromMa: 170, toMa: 141, coverage: "115 Jurassic spp. in archive" },
  { branch: "Ammonitina · Cardioceratidae", fromMa: 165, toMa: 149, coverage: "115 Jurassic spp. in archive" },
  { branch: "Ammonitina · Acanthoceratoidea", fromMa: 113, toMa: 89, coverage: "109 Cretaceous spp. in archive" },
  { branch: "Ancyloceratina · Nostoceratidae", fromMa: 94, toMa: 66, coverage: "109 Cretaceous spp. in archive" },
  { branch: "Ancyloceratina · Baculitidae", fromMa: 94, toMa: 66, coverage: "109 Cretaceous spp. in archive" },
  { branch: "Ancyloceratina · Scaphitidae", fromMa: 94, toMa: 66, coverage: "109 Cretaceous spp. in archive" },
];

export const AMMONITE_NODES: CollectNode[] = [
  {
    slug: "dactylioceras-athleticum",
    name: "Dactylioceras athleticum",
    commonName: "Whitby snakestone ammonite",
    order: "Ammonitina · Hildoceratoidea",
    stage: 1,
    ma: 183,
    ageLabel: "Early Jurassic (Toarcian), ~183 Ma",
    locality: "Whitby, Yorkshire, UK (market); archive range Pliensbachian–Toarcian",
    cover: "ammonites/dactylioceras-athleticum/01.webp",
    coverSize: [1200, 1200],
    why: "The Whitby snakestone is the ammonite the public already knows — Dactylioceras made the Jurassic Coast famous and still defines the classic ribbed ammonite shape.",
    rankReason:
      "Rank #1 because it is the safest first ammonite: huge supply, honest UK material, low forgery pressure, and instant recognisability. Market pieces are usually labelled Dactylioceras commune — buy the genus, verify against archive photos.",
    stars: { representativeness: 5, rarity: 2, priceFriendliness: 4, fakeCheckEase: 4, displayAppeal: 4 },
    evidence: {
      representativeness: "Hildoceratoidea is the Early Jurassic radiation; Dactylioceras is its market and textbook face.",
      rarity: "Whitby produces them in quantity; PBDB lists 20 records for D. athleticum, 48 for D. commune.",
      priceFriendliness: "Small Whitby pieces start at pocket-money level; large prepared nodules climb.",
      fakeCheckEase: "Too abundant to fake; risk is carved detail on worn pieces and mislabelled species.",
      displayAppeal: "Bold ribs and a perfect coil — reads across a room.",
    },
    price: { low: 15, high: 457, typical: "~$60", source: "GENUS asking prices, dealer audit 2026-12-15 (£12–360 converted, present in 5 of 10 channels)", sampled: "2026-12-15", note: "Ordinary Whitby Dactylioceras (usually labelled D. commune) sits at the low end; large, fully prepared nodules reach the top. Species-level ID of market pieces is often optimistic." },
    pbdbOccurrences: "PBDB: 20 occurrence records for D. athleticum; 48 for D. commune.",
    fakeChecks: [
      "Ribs should cross the venter continuously; carved ribs stop or change rhythm at the keel.",
      "Check the centre: a glued-in inner whorl shows a colour and texture break.",
      "Be wary of 'complete body chamber' claims on worn beach material — preparation can invent an aperture.",
    ],
    alternate: { slug: "hildoceras-bifrons", name: "Hildoceras bifrons", note: "The other Whitby classic, with a keeled shell — same superfamily, same honest market." },
    faq: [
      { q: "What ammonite should a beginner buy first?", a: "A Whitby Dactylioceras. Supply is large, prices start low, forgery is rare, and it is the classic ribbed ammonite shape." },
      { q: "Why do dealers label it Dactylioceras commune?", a: "D. commune is the best-known Whitby species and the default dealer label; many market pieces are Dactylioceras species that cannot be separated without locality and horizon data." },
    ],
  },
  {
    slug: "promicroceras-planicosta",
    name: "Promicroceras planicosta",
    commonName: "Lyme Regis pyrite ammonite",
    order: "Ammonitina · Eoderoceratidae",
    stage: 1,
    ma: 196,
    ageLabel: "Early Jurassic (Sinemurian), ~196 Ma",
    locality: "Lyme Regis, Dorset, UK",
    cover: "ammonites/promicroceras-planicosta/01.webp",
    coverSize: [1097, 1200],
    why: "The golden pyrite ammonite of Lyme Regis — Mary Anning's coast, and the small ribbed shell that taught Britain what an ammonite was.",
    rankReason:
      "The story node. Cheap, beautiful in pyrite, and tied to the most famous fossil coast on Earth. Buy a single first; clusters are a later upgrade.",
    stars: { representativeness: 4, rarity: 2, priceFriendliness: 5, fakeCheckEase: 4, displayAppeal: 3 },
    evidence: {
      representativeness: "Eoderoceratidae anchors the early Ammonitina radiation after the Triassic–Jurassic boundary.",
      rarity: "Lyme Regis foreshore supply is steady; PBDB lists just 7 records — sampling, not scarcity.",
      priceFriendliness: "Singles are among the cheapest named ammonites; multi-ammonite clusters are the expensive form.",
      fakeCheckEase: "Pyrite originals are hard to fake; risk is assembled clusters and lacquered decay.",
      displayAppeal: "Small but golden — a jewel rather than a shelf piece.",
    },
    price: { low: 14, high: 88, typical: "~$35", source: "asking prices, dealer audit 2026-12-15 (£11–69 converted, present in 4 of 10 channels)", sampled: "2026-12-15", note: "Single Lyme Regis specimens. Pyrite clusters of many individuals ask $395–1,095 in the same audit — a different product." },
    pbdbOccurrences: "PBDB: 7 occurrence records.",
    fakeChecks: [
      "Pyrite disease: white/grey powder or a sulphur smell means active decay — ask how it was stabilised.",
      "Clusters: check every ammonite sits in the same rock; assembled clusters mix matrix colours.",
      "Lacquer can hide decay and repairs — a matte, dry surface is healthier than a glossy one.",
    ],
    alternate: { slug: "asteroceras-sp", name: "Asteroceras sp.", note: "Larger Charmouth contemporary from the same coast — same stage, more presence." },
    faq: [
      { q: "Why are Lyme Regis ammonites golden?", a: "They are preserved in pyrite (iron sulphide) in the Lower Lias clays. The gold colour is mineral, not paint — but pyrite can decay, so ask about stabilisation." },
    ],
  },
  {
    slug: "tragophylloceras-sp",
    name: "Tragophylloceras sp.",
    commonName: "Green Ammonite Beds phylloceratid",
    order: "Phylloceratina",
    stage: 1,
    ma: 193,
    ageLabel: "Early Jurassic (Sinemurian–Pliensbachian), ~193 Ma",
    locality: "Charmouth / Lyme Regis, Dorset, UK (market)",
    cover: "ammonites/tragophylloceras-sp/03.webp",
    coverSize: [1200, 800],
    why: "Phylloceratina is the conservative branch — smooth, involute shells that changed little for 135 million years while Ammonitina experimented around them.",
    rankReason:
      "Your Phylloceratina node in its most buyable form: Jurassic Coast material with named beds and honest preparation. Madagascar Phylloceras is the polished alternative (see alternate).",
    stars: { representativeness: 5, rarity: 3, priceFriendliness: 3, fakeCheckEase: 4, displayAppeal: 3 },
    evidence: {
      representativeness: "Phylloceratina survived from the Triassic to the end-Cretaceous with one body plan — the path needs that counterpoint.",
      rarity: "Good Charmouth pieces are a minority of finds; genus-level market supply is steady.",
      priceFriendliness: "Mid-range: more than Dactylioceras, far less than large display ammonites.",
      fakeCheckEase: "UK-collected material with bed data is low-risk; check preparation fill at the umbilicus.",
      displayAppeal: "Smooth, elegant, understated — the connoisseur's coil.",
    },
    price: { low: 24, high: 324, typical: "~$68", source: "asking prices, UK dealer listings sampled 2026-12-16 (£19–255 converted, n≈8)", sampled: "2026-12-16", note: "Ordinary Green Ammonite Beds / Black Ven pieces at the low end; large bowl-prepped specimens reach the top." },
    pbdbOccurrences: "PBDB genus range Hettangian–Toarcian (201.4–174.7 Ma) in our archive record.",
    fakeChecks: [
      "Umbilicus first: filler hides where the inner whorls meet — look for texture change.",
      "Green Ammonite Beds pieces should carry bed/locality data; 'Dorset' alone is weaker provenance.",
      "Split nodules: both halves should mirror — a mismatched pair is two fossils, not one.",
    ],
    alternate: { slug: "phylloceras-velledae", name: "Phylloceras velledae", note: "Madagascar Cretaceous phylloceratid, usually sold polished or as split pairs — same suborder, different market lessons." },
    faq: [
      { q: "What is a phylloceratid ammonite?", a: "A member of Phylloceratina, the smooth-shelled conservative branch of ammonites that persisted from the Triassic to the end of the Cretaceous." },
    ],
  },
  {
    slug: "lytoceras-fimbriatum",
    name: "Lytoceras fimbriatum",
    commonName: "Loosely coiled lytoceratid",
    order: "Lytoceratina",
    stage: 2,
    ma: 190,
    ageLabel: "Early Jurassic (Sinemurian–Pliensbachian), ~190 Ma",
    locality: "France / UK / Madagascar (market)",
    cover: "ammonites/lytoceras-fimbriatum/04.webp",
    coverSize: [1200, 800],
    why: "Lytoceratina is the third great suborder — loosely coiled, fast-expanding shells that gave rise to the heteromorphs later on this path.",
    rankReason:
      "Completes the three-suborder set (Phylloceratina, Lytoceratina, Ammonitina) before the path turns to the Cretaceous. Buy a modest European piece; giant Madagascar display pieces are a different budget.",
    stars: { representativeness: 5, rarity: 2, priceFriendliness: 3, fakeCheckEase: 3, displayAppeal: 4 },
    evidence: {
      representativeness: "Without Lytoceratina the tree has no root for the heteromorph finale.",
      rarity: "PBDB lists 201 occurrence records — geologically common, market supply steady.",
      priceFriendliness: "Small UK/French pieces are accessible; size is priced brutally.",
      fakeCheckEase: "Large Madagascar pieces may be composite or heavily restored; small European material is safer.",
      displayAppeal: "Open coil and frilled ribs photograph and display beautifully.",
    },
    price: { low: 41, high: 410, typical: "~$75", source: "asking prices sampled 2026-12-16 (£32–€380 converted, n≈5, ordinary specimens)", sampled: "2026-12-16", note: "Ordinary UK/French/Madagascar pieces. Giant mounted Madagascar specimens ask thousands and are excluded from this band." },
    pbdbOccurrences: "PBDB: 201 occurrence records.",
    fakeChecks: [
      "Whorl overlap: Lytoceras whorls barely touch — a tight coil labelled Lytoceras is probably something else.",
      "Large pieces: ask for restoration percentage; composite whorls are the known risk.",
      "Age labels: Madagascar material is often labelled Middle Jurassic for a Lower Jurassic species — a dealer-knowledge tell.",
    ],
    alternate: { slug: "desmoceras-sp", name: "Desmoceras sp.", note: "Smooth Cretaceous desmoceratid from Madagascar, usually polished — the split-pair lesson in one purchase." },
    faq: [
      { q: "How do you recognise a lytoceratid?", a: "Loose coiling with whorls that barely overlap and a rapidly expanding shell — the opposite of the tight phylloceratid coil." },
    ],
  },
  {
    slug: "perisphinctes-sp",
    name: "Perisphinctes sp.",
    commonName: "Madagascar Jurassic ammonite",
    order: "Ammonitina · Perisphinctoidea",
    stage: 2,
    ma: 155,
    ageLabel: "Late Jurassic (Oxfordian–Kimmeridgian), ~155 Ma",
    locality: "Sakaraha, Toliara, Madagascar (market)",
    cover: "ammonites/perisphinctes-sp/03.webp",
    coverSize: [1200, 900],
    why: "Perisphinctoidea dominated Late Jurassic seas worldwide; Madagascar's polished Perisphinctes is how most collectors first meet that world.",
    rankReason:
      "The Madagascar node — deliberately placed in Stage 2, after UK material has trained your eye, because this market sells polish, split pairs and loose labels. The fossil is real; the labelling is the lesson.",
    stars: { representativeness: 4, rarity: 1, priceFriendliness: 5, fakeCheckEase: 3, displayAppeal: 4 },
    evidence: {
      representativeness: "Perisphinctids are the Late Jurassic index fossils across three continents.",
      rarity: "PBDB genus records: 495. Madagascar supply is industrial in scale.",
      priceFriendliness: "The cheapest large ammonite you can buy, by the centimetre.",
      fakeCheckEase: "Fossils are genuine; risks are undisclosed repair, mismatched split halves and wrong age/species labels.",
      displayAppeal: "Cut-and-polished pairs show crystal chambers — undeniable shelf presence.",
    },
    price: { low: 4, high: 245, typical: "~$31", source: "asking prices sampled 2026-12-16 (dealer listings, n≈10; audit presence 6 of 10 channels)", sampled: "2026-12-16", note: "Tiny polished pieces at the low end; large cut-and-polished pairs at the top. The commercial relative Kranosphinctes has no license-clean photos in our archive — buy the genus, verify the label." },
    pbdbOccurrences: "PBDB: 495 occurrence records for the genus.",
    fakeChecks: [
      "Split pair: both halves must mirror chamber-for-chamber; mismatched halves are two different ammonites.",
      "Polish hides repair — check the venter and umbilicus for filler under raking light.",
      "Age check: Madagascar Perisphinctes is Late Jurassic; 'Triassic' or 'Lower Jurassic' labels signal a careless dealer.",
    ],
    alternate: { slug: "kosmoceras-sp", name: "Kosmoceras sp.", note: "Callovian perisphinctoid relative from Russia/UK — same superfamily story, pyrite preservation." },
    faq: [
      { q: "Are Madagascar polished ammonites real?", a: "Yes — the fossils are genuine Jurassic ammonites. What needs checking is repair disclosure, split-pair matching and label accuracy, not authenticity of the shell itself." },
    ],
  },
  {
    slug: "quenstedtoceras-lamberti",
    name: "Quenstedtoceras lamberti",
    commonName: "Russian pyrite ammonite",
    order: "Ammonitina · Cardioceratidae",
    stage: 2,
    ma: 162,
    ageLabel: "Middle–Late Jurassic (Callovian–Oxfordian), ~162 Ma",
    locality: "Volga region, Russia (market)",
    cover: "ammonites/quenstedtoceras-lamberti/01.webp",
    coverSize: [1200, 1031],
    why: "Cardioceratidae marks the boreal Jurassic — and Russian pyrite preservation turns this node into the path's jewel piece.",
    rankReason:
      "The iridescence node. You are paying for preservation, not rarity, and learning the Russian market's specific risk: beautiful shells remounted on rebuilt matrix.",
    stars: { representativeness: 4, rarity: 3, priceFriendliness: 3, fakeCheckEase: 3, displayAppeal: 5 },
    evidence: {
      representativeness: "Cardioceratids are the Callovian–Oxfordian boreal index group.",
      rarity: "PBDB lists 7 species records; market supply depends on Russian export flow.",
      priceFriendliness: "Mid-to-high; iridescent completeness is priced steeply.",
      fakeCheckEase: "Known risk is remounting on reconstructed matrix, not fake shells.",
      displayAppeal: "Pyrite and mother-of-pearl fire — the prettiest node on the path.",
    },
    price: { low: 120, high: 400, typical: "~$220", source: "asking prices, dealer audit 2026-12-15 (present in 3 of 10 channels)", sampled: "2026-12-15", note: "Russian/Polish material. Matrix-mounted pieces should be priced as shell-plus-presentation, not as natural association." },
    pbdbOccurrences: "PBDB: 7 occurrence records.",
    fakeChecks: [
      "Matrix seam: a shell sitting in a colour-matched but texture-different block is remounted — fine if disclosed and priced so.",
      "Iridescence should follow shell growth lines; painted rainbow sheen sits on top of ribs.",
      "Ask for the river/locality name; vague 'Russia' labels correlate with rebuilt pieces.",
    ],
    alternate: { slug: "cardioceras-sp", name: "Cardioceras sp.", note: "Same family, later Jurassic — the cardioceratid story continued." },
    faq: [
      { q: "Why are Russian ammonites iridescent?", a: "Original aragonite shell survives in Volga clays, and its layered microstructure diffracts light. The fire is mineralogy, not coating — check it follows growth lines." },
    ],
  },
  {
    slug: "mammites-nodosoides",
    name: "Mammites nodosoides",
    commonName: "Moroccan Turonian ammonite",
    order: "Ammonitina · Acanthoceratoidea",
    stage: 2,
    ma: 92,
    ageLabel: "Late Cretaceous (Turonian), ~92 Ma",
    locality: "Morocco (market)",
    cover: "ammonites/mammites-nodosoides/01.webp",
    coverSize: [1200, 901],
    why: "Acanthoceratoidea produced the great Cretaceous giants; Mammites is the buyable face of that radiation and the Moroccan market in one node.",
    rankReason:
      "Your first Moroccan purchase, placed after Madagascar and Russia have taught label scepticism. Knobbly, sculptural, and priced by preparation honesty.",
    stars: { representativeness: 4, rarity: 2, priceFriendliness: 4, fakeCheckEase: 2, displayAppeal: 5 },
    evidence: {
      representativeness: "Turonian acanthoceratids mark the Cretaceous thermal maximum seas.",
      rarity: "PBDB lists 41 records; Moroccan supply is steady.",
      priceFriendliness: "Large display size for mid-range money — Morocco's value proposition.",
      fakeCheckEase: "Restored tubercles and composite whorls are the documented risks.",
      displayAppeal: "Heavy, knobbly, architectural — a centrepiece shell.",
    },
    price: { low: 29, high: 395, typical: "~$120", source: "asking prices, dealer audit 2026-12-15 (present in 4 of 10 channels)", sampled: "2026-12-15", note: "Moroccan material; price tracks size, tubercle completeness and preparation. Mantelliceras is the usual companion purchase." },
    pbdbOccurrences: "PBDB: 41 occurrence records.",
    fakeChecks: [
      "Tubercles first: natural knobs vary; restored knobs are uniform and sit on the shell.",
      "UV photos reveal filler across whorl seams — ask before paying display prices.",
      "Weight test: a suspiciously light large shell may be part resin composite.",
    ],
    alternate: { slug: "mantelliceras-sp", name: "Mantelliceras sp.", note: "Cenomanian Moroccan acanthoceratid, often sold alongside Mammites — same market, same checks." },
    faq: [
      { q: "Are Moroccan ammonites fake?", a: "Mostly real fossils with undisclosed restoration. Price the restoration: UV photos, tubercle inspection and a written restoration percentage." },
    ],
  },
  {
    slug: "baculites-compressus",
    name: "Baculites compressus",
    commonName: "Straight-shelled baculite",
    order: "Ancyloceratina · Baculitidae",
    stage: 2,
    ma: 78,
    ageLabel: "Late Cretaceous (Campanian), ~78 Ma",
    locality: "Pierre Shale, South Dakota / Montana, USA (market)",
    cover: "ammonites/baculites-compressus/01.webp",
    coverSize: [1200, 893],
    why: "The ammonite that uncoiled completely — Baculites proves the coil was optional, and its suture pattern is a work of art.",
    rankReason:
      "The heteromorph gateway: cheap, honest US material that teaches uncoiled shells before the expensive corkscrews. Buy sutures and iridescence, not length alone.",
    stars: { representativeness: 5, rarity: 2, priceFriendliness: 4, fakeCheckEase: 4, displayAppeal: 3 },
    evidence: {
      representativeness: "Baculitidae is the straight-shell endpoint of heteromorph evolution.",
      rarity: "PBDB lists 27 species records; Pierre Shale supply is large.",
      priceFriendliness: "Fragments are cheap; long iridescent sections climb.",
      fakeCheckEase: "Low forgery pressure; resin stabilisation should be disclosed, not hidden.",
      displayAppeal: "A polished section shows fractal sutures no coiled ammonite can match.",
    },
    price: { low: 25, high: 320, typical: "~$70", source: "asking prices sampled 2026-12-16 (dealer/Etsy listings, n≈8; audit from £53)", sampled: "2026-12-16", note: "Ordinary Pierre Shale sections. Long, iridescent, bite-marked or association pieces ask far above this band." },
    pbdbOccurrences: "PBDB: 27 occurrence records.",
    fakeChecks: [
      "Sutures should be fractal and continuous; painted sutures repeat too regularly.",
      "Ask about resin/opticon stabilisation — common, legitimate, but price-relevant.",
      "Iridescence is original aragonite; uniform rainbow coating over breaks is not.",
    ],
    alternate: { slug: "jeletzkytes-sp", name: "Jeletzkytes sp.", note: "Scaphitid relative from the same Pierre Shale seas — the coil half-unwound." },
    faq: [
      { q: "Is Baculites an ammonite or a nautiloid?", a: "An ammonite — a heteromorph that secondarily straightened its shell. Its complex fractal sutures separate it from nautiloids at a glance." },
    ],
  },
  {
    slug: "eubostrychoceras-sp",
    name: "Eubostrychoceras sp.",
    commonName: "Corkscrew heteromorph",
    order: "Ancyloceratina · Nostoceratidae",
    stage: 3,
    ma: 85,
    ageLabel: "Late Cretaceous (Turonian–Campanian), ~85 Ma",
    locality: "Madagascar (market, usually labelled E. indopacificum)",
    cover: "ammonites/eubostrychoceras-sp/01.webp",
    coverSize: [861, 1200],
    why: "The corkscrew shell is heteromorph evolution at its most theatrical — an ammonite that abandoned the coil for a helix.",
    rankReason:
      "The advanced sculpture node. Madagascar material is buyable but association plates and composites are this market's known trap, so it sits in Stage 3.",
    stars: { representativeness: 5, rarity: 3, priceFriendliness: 3, fakeCheckEase: 2, displayAppeal: 5 },
    evidence: {
      representativeness: "Nostoceratidae helices are the heteromorph icon; no normal coil teaches this lesson.",
      rarity: "PBDB genus records: 64; complete helices are a minority of finds.",
      priceFriendliness: "Mid-range for genuine complete helices; plates ask more.",
      fakeCheckEase: "Moroccan/Madagascar heteromorph plates are composite-prone; single helices are safer.",
      displayAppeal: "The single most sculptural ammonite most collectors will own.",
    },
    price: { low: 55, high: 228, typical: "~$120", source: "GENUS asking prices, dealer audit 2026-12-15 (E. indopacificum, present in 4 of 10 channels)", sampled: "2026-12-15", note: "Madagascar material sold at genus/species label E. indopacificum; our archive photos are genus-level, so the node is honestly labelled sp." },
    pbdbOccurrences: "PBDB: 64 occurrence records for the genus.",
    fakeChecks: [
      "Helix continuity: whorls should grow smoothly; a jump in diameter marks a composite join.",
      "Association plates: every fossil on the plate should share matrix colour and preservation.",
      "A perfect helix at a fragment price is assembled until proven otherwise.",
    ],
    alternate: { slug: "crioceratites-sp", name: "Crioceratites sp.", note: "Open-coiled ancyloceratid — the heteromorph story at its beginning rather than its climax." },
    faq: [
      { q: "Why did some ammonites uncoil?", a: "Heteromorphs explored feeding and buoyancy niches normal coils could not — helices, hooks and straight shells are experiments from the last 40 million years of ammonite history." },
    ],
  },
  {
    slug: "discoscaphites-conradi",
    name: "Discoscaphites conradi",
    commonName: "Last-days scaphite",
    order: "Ancyloceratina · Scaphitidae",
    stage: 3,
    ma: 69,
    ageLabel: "Late Cretaceous (Maastrichtian), ~69 Ma",
    locality: "Fox Hills / Pierre Shale, South Dakota, USA (market)",
    cover: "ammonites/discoscaphites-conradi/03.webp",
    coverSize: [1200, 881],
    why: "Scaphitids swam in the last ammonite seas, a few million years from the asteroid — this node closes the tree at the extinction.",
    rankReason:
      "The finale. Iridescent Pierre Shale material with honest US provenance, priced by completeness and fire. Owning it completes Devonian-to-Maastrichtian in ten purchases.",
    stars: { representativeness: 5, rarity: 3, priceFriendliness: 3, fakeCheckEase: 3, displayAppeal: 4 },
    evidence: {
      representativeness: "Scaphitidae is the final heteromorph family; Discoscaphites reaches the last Maastrichtian zones.",
      rarity: "PBDB lists 75 records; complete iridescent pieces are the minority.",
      priceFriendliness: "Mid-range; macroconch size and iridescence drive the top.",
      fakeCheckEase: "US material, moderate risk: repaired body chambers and enhanced iridescence.",
      displayAppeal: "Hooked shell with mother-of-pearl fire — a quiet, beautiful ending.",
    },
    price: { low: 51, high: 450, typical: "~$120", source: "asking prices sampled 2026-12-16 (dealer listings, n≈6)", sampled: "2026-12-16", note: "Fox Hills/Pierre Shale specimens. Giant macroconchs and association pieces reach the top of the band." },
    pbdbOccurrences: "PBDB: 75 occurrence records.",
    fakeChecks: [
      "Body chamber hook is the repair point — check the final bend for filler.",
      "Iridescence should be patchy and shell-bound; uniform rainbow is coating.",
      "Zone data (e.g. Hoploscaphites nicolletii zone) is a provenance plus worth paying for.",
    ],
    alternate: { slug: "hoploscaphites-nodosus", name: "Hoploscaphites nodosus", note: "Knobbly scaphitid from the same formations — same finale, more sculpture." },
    faq: [
      { q: "What was the last ammonite?", a: "Scaphitids such as Discoscaphites lived in the final Maastrichtian, within a few million years of the end-Cretaceous extinction 66 million years ago." },
    ],
  },
];

export const RANKED_AMMONITE_NODES = [...AMMONITE_NODES].sort(
  (a, b) => composite(b) - composite(a),
);

export function ammoniteNodeRank(slug: string): number {
  return RANKED_AMMONITE_NODES.findIndex((n) => n.slug === slug) + 1;
}
