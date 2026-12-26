// Best Picker data (2026-12-25 user-needs redesign).
// Structure: category (Trilobites / Ammonites / Shark Teeth) × dimension.
// Most Popular ranked by real eBay listed volume, initial manual sample
// 2026-12-25 (33 species; see ebay-initial-sample-2026-12-25.md).
// Price bands = sampled low–high, typical = sampled median (asking, USD).
// Hottest has no time series yet: tracking started 2026-12-25, ordering
// mirrors listed volume until trend data exists. Species with no listings
// (Kootenia, Helicoprion) are removed from recommendation rows.
import { COLLECT_NODES, type CollectNode } from "./collectTrilobites";
import { AMMONITE_NODES } from "./collectAmmonites";

export { ebaySearchUrl } from "./affiliate";

export type BeautyLabel =
  | "Biggest"
  | "Most dramatic"
  | "Most complete"
  | "Best colour"
  | "Finest detail";

export type Pick = {
  slug: string;
  name: string;
  cover: string;
  beauty?: BeautyLabel;
  hook: string;
  origin: string | null; // market locality; null = pending, never invented
  age: string | null; // e.g. "390 million years ago"
  low: number | null;
  high: number | null;
  typical: string | null;
  ebayQuery: string;
  listed: number | null; // eBay listings at sample date; null = unsampled
  listedLabel?: string; // e.g. "8,300+" when count is a floor
};

// eBay Browse API snapshot 2026-12-26 (66 species, weekly workflow;
// data/ebay-snapshots.json). listed = snapshot total for the exact-name
// query ("<name> fossil" / "<name> tooth fossil", no category filter) —
// a different scope from the dinosaur tooth survey counts (fossils
// category only; e.g. Spinosaurus 4,299 here vs 2,100 there). Cards use
// snapshot numbers uniformly. typical = median asking USD, low = cheapest
// fixed-price listing (ceil to $), hand-checked 2026-12-26: lows omitted
// where the cheapest listing was parts/fragments, a wrong species, a
// generic-title item or a mixed lot.
const SAMPLE: Record<string, { listed: number; label?: string; low?: number; median: number; high?: number }> = {
  "afrovenator": { listed: 79, low: 52, median: 130, high: 689 },
  "arctinurus-boltoni": { listed: 35, low: 32, median: 200, high: 535 },
  "asaphus-expansus": { listed: 10, low: 32, median: 350, high: 650 },
  "asteroceras-sp": { listed: 63, low: 24, median: 167, high: 1524 },
  "baculites-compressus": { listed: 34, low: 5, median: 20, high: 175 },
  "carcharias-taurus": { listed: 51, low: 12, median: 28, high: 49 },
  "carcharodontosaurus": { listed: 526, low: 70, median: 220, high: 1050 },
  "cleoniceras-sp": { listed: 540, low: 10, median: 36, high: 391 },
  "cosmopolitodus-hastalis": { listed: 69, low: 10, median: 48, high: 225 },
  "cretalamna-appendiculata": { listed: 65, low: 6, median: 17, high: 79 },
  "cretoxyrhina-mantelli": { listed: 50, low: 10, median: 25, high: 270 },
  "crioceratites-sp": { listed: 50, low: 60, median: 107, high: 2844 },
  "crotalocephalus-sp": { listed: 153, low: 24, median: 62, high: 700 },
  "dactylioceras-athleticum": { listed: 21, low: 10, median: 40, high: 771 },
  "desmoceras-sp": { listed: 57, low: 6, median: 23, high: 212 },
  "dicranurus-monstrosus": { listed: 22, low: 207, median: 1299, high: 3450 },
  "discoscaphites-conradi": { listed: 6, median: 77, high: 614 },
  "ditomopyge-scitula": { listed: 19, low: 13, median: 39, high: 40 },
  "douvilleiceras-sp": { listed: 220, low: 11, median: 75, high: 440 },
  "drotops-megalomanicus": { listed: 87, median: 303, high: 4200 },
  "edmontosaurus": { listed: 100, low: 10, median: 40, high: 300 },
  "eldredgeops-rana": { listed: 30, low: 8, median: 50, high: 1000 },
  "elrathia-kingii": { listed: 142, low: 6, median: 26, high: 240 },
  "enchodus": { listed: 381, low: 2, median: 12, high: 175 },
  "eubostrychoceras-sp": { listed: 56, low: 31, median: 77, high: 920 },
  "flexicalymene-retrorsa": { listed: 24, low: 8, median: 20, high: 150 },
  "galeocerdo-cuvier": { listed: 112, low: 7, median: 27, high: 205 },
  "gerastos-granulosus": { listed: 30, low: 15, median: 50, high: 665 },
  "globidens": { listed: 231, low: 5, median: 5, high: 406 },
  "hadrosaur": { listed: 118, low: 10, median: 35, high: 500 },
  "hemipristis-serra": { listed: 250, low: 5, median: 22, high: 640 },
  "hildoceras-bifrons": { listed: 29, low: 9, median: 31, high: 750 },
  "hollardops-mesocristata": { listed: 126, low: 8, median: 75, high: 860 },
  "hoploscaphites-nodosus": { listed: 11, median: 280, high: 458 },
  "illaenus-sp": { listed: 16, low: 16, median: 86, high: 900 },
  "itagnostus-interstrictus": { listed: 54, low: 5, median: 13, high: 93 },
  "kosmoceras-sp": { listed: 52, low: 10, median: 22, high: 200 },
  "lytoceras-fimbriatum": { listed: 31, low: 29, median: 50, high: 182 },
  "majungasaurus": { listed: 110, low: 35, median: 63, high: 300 },
  "mammites-nodosoides": { listed: 32, low: 19, median: 40, high: 350 },
  "mantelliceras-sp": { listed: 48, low: 10, median: 42, high: 292 },
  "mosasaur": { listed: 771, low: 3, median: 16, high: 250 },
  "mosasaurus": { listed: 754, low: 3, median: 35, high: 700 },
  "olenellus-gilberti": { listed: 14, low: 35, median: 119, high: 1200 },
  "otodus-angustidens": { listed: 80, low: 7, median: 45, high: 417 },
  "otodus-auriculatus": { listed: 53, median: 38, high: 200 },
  "otodus-chubutensis": { listed: 64, median: 50, high: 3371 },
  "otodus-megalodon": { listed: 480, median: 35, high: 3900 },
  "otodus-obliquus": { listed: 585, low: 5, median: 24, high: 249 },
  "perisphinctes-sp": { listed: 137, low: 6, median: 30, high: 400 },
  "phacops-sp": { listed: 270, median: 60, high: 400 },
  "pliosaurus": { listed: 421, low: 9, median: 10, high: 3000 },
  "prognathodon": { listed: 129, low: 16, median: 59, high: 1200 },
  "promicroceras-planicosta": { listed: 41, low: 13, median: 20, high: 307 },
  "ptychodus-mortoni": { listed: 3, median: 50, high: 75 },
  "quenstedtoceras-lamberti": { listed: 18, low: 9, median: 33, high: 235 },
  "sauropod": { listed: 170, low: 20, median: 90, high: 1999 },
  "scapanorhynchus-texanus": { listed: 141, low: 5, median: 15, high: 100 },
  "spinosaurus": { listed: 4299, median: 71, high: 385 },
  "squalicorax-kaupi": { listed: 93, low: 4, median: 10, high: 30 },
  "striatolamia-macrota": { listed: 49, low: 4, median: 13, high: 83 },
  "suchomimus": { listed: 117, low: 30, median: 90, high: 1500 },
  "tragophylloceras-sp": { listed: 84, low: 18, median: 104, high: 384 },
  "triceratops": { listed: 273, low: 8, median: 37, high: 750 },
  "tyrannosaurus": { listed: 257, median: 404, high: 12000 },
  "walliserops-trifurcatus": { listed: 7, low: 500, median: 790, high: 1600 },
};

function applySample(pick: Pick): Pick {
  const sm = SAMPLE[pick.slug];
  if (!sm) return { ...pick, listed: pick.listed ?? null };
  return {
    ...pick,
    listed: sm.listed,
    listedLabel: sm.label,
    // Sampled species: snapshot is authoritative — an omitted low means
    // the cheapest listing failed the hand check, never fall back.
    low: sm.low ?? null,
    high: sm.high ?? null,
    typical: `~$${sm.median.toLocaleString()}`,
  };
}

/** Sampled price for a species page (2026-12-26 API snapshot): typical (median
 *  asking) + verified entry price + listed count. Null when unsampled —
 *  species pages then show no price rather than an invented one. */
export function sampledPrice(
  slug: string,
  name?: string,
): { typical: number; low: number | null; listed: number; listedLabel?: string } | null {
  const byName = name
    ? name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
    : "";
  const sm = SAMPLE[slug] ?? (byName ? SAMPLE[byName] : undefined);
  if (!sm) return null;
  return { typical: sm.median, low: sm.low ?? null, listed: sm.listed, listedLabel: sm.label };
}

const ALL: CollectNode[] = [...COLLECT_NODES, ...AMMONITE_NODES];

function fromNode(slug: string, hook: string, beauty?: BeautyLabel): Pick {
  const n = ALL.find((x) => x.slug === slug);
  if (!n) throw new Error(`toolsDemo: unknown collect node ${slug}`);
  return applySample({
    slug: n.slug,
    name: n.name,
    cover: n.cover,
    beauty,
    hook,
    origin: n.locality.split("(")[0].trim(),
    age: `${n.ma} million years ago`,
    low: n.price.low,
    high: n.price.high,
    typical: n.price.typical,
    ebayQuery: `${n.name.replace(/ sp\.$/, "")} fossil`,
    listed: null,
  });
}

function entryPick(p: Omit<Pick, "listed">): Pick {
  return applySample({ ...p, listed: null });
}

const DITOMOPYGE = entryPick({
  slug: "ditomopyge-scitula",
  name: "Ditomopyge scitula",
  cover: "trilobites/ditomopyge-scitula/01.webp",
  beauty: "Most complete",
  hook: "One of the last trilobites on Earth — Carboniferous, complete, pocket money.",
  origin: "Kansas / Texas, USA",
  age: "~310 million years ago",
  low: 15,
  high: 75,
  typical: "from $15",
  ebayQuery: "Ditomopyge scitula fossil",
});

const ILLAENUS = entryPick({
  slug: "illaenus-sp",
  name: "Illaenus sp.",
  cover: "trilobites/illaenus-sp/01.webp",
  beauty: "Biggest",
  hook: "Smooth, chunky Ordovician trilobite — the biggest look per dollar.",
  origin: "St Petersburg, Russia",
  age: "Ordovician · ~465 million years ago",
  low: 19,
  high: 99,
  typical: "from $19",
  ebayQuery: "Illaenus fossil",
});

const PHACOPS = entryPick({
  slug: "phacops-sp",
  name: "Phacops sp.",
  cover: "trilobites/phacops-sp/01.webp",
  hook: "The most-listed trilobite on eBay — big compound eyes, endless choice.",
  origin: "Morocco",
  age: "Devonian · ~390 million years ago",
  low: null, high: null, typical: null,
  ebayQuery: "Phacops fossil",
});
const ASTEROCERAS = entryPick({
  slug: "asteroceras-sp",
  name: "Asteroceras sp.",
  cover: "ammonites/asteroceras-sp/01.webp",
  hook: "Bold-ribbed Jurassic spiral — the connoisseur's big ammonite.",
  origin: "United Kingdom",
  age: "Jurassic · ~195 million years ago",
  low: null, high: null, typical: null,
  ebayQuery: "Asteroceras fossil",
});
const CRIOCERATITES = entryPick({
  slug: "crioceratites-sp",
  name: "Crioceratites sp.",
  cover: "ammonites/crioceratites-sp/01.webp",
  hook: "Loosely coiled heteromorph — an ammonite that broke the spiral rules.",
  origin: "France",
  age: "Cretaceous · ~130 million years ago",
  low: null, high: null, typical: null,
  ebayQuery: "Crioceratites fossil",
});
const HILDOCERAS = entryPick({
  slug: "hildoceras-bifrons",
  name: "Hildoceras bifrons",
  cover: "ammonites/hildoceras-bifrons/01.webp",
  hook: "Whitby's keeled classic, named for St Hilda's snakes.",
  origin: "Whitby, United Kingdom",
  age: "Jurassic · ~183 million years ago",
  low: null, high: null, typical: null,
  ebayQuery: "Hildoceras bifrons fossil",
});
const WALLISEROPS = entryPick({
  slug: "walliserops-trifurcatus",
  name: "Walliserops trifurcatus",
  cover: "trilobites/walliserops-trifurcatus/03.webp",
  beauty: "Most dramatic",
  hook: "The trident-headed Moroccan phacopid — a showpiece that rarely lists.",
  origin: "Morocco",
  age: "Devonian · ~400 million years ago",
  low: null, high: null, typical: null,
  ebayQuery: "Walliserops trifurcatus fossil",
});
const HOPLOSCAPHITES = entryPick({
  slug: "hoploscaphites-nodosus",
  name: "Hoploscaphites nodosus",
  cover: "ammonites/hoploscaphites-nodosus/01.webp",
  hook: "Knobbly hooked ammonite from the last dinosaur seas.",
  origin: "South Dakota, USA",
  age: "Cretaceous · ~70 million years ago",
  low: null, high: null, typical: null,
  ebayQuery: "Hoploscaphites nodosus fossil",
});


// Rare but buyable (homepage Rare shelf): sampled listed <= 15 and > 0,
// checked 2026-12-25. Zero-listing watchlist species stay on Rarity Radar.
// categoryId lets the homepage filter scope the Rare row per category;
// shark teeth currently have no sampled species at <=15 listed, so that
// filter honestly shows none rather than padding with common species.
export type RarePick = Pick & { categoryId: string };
export const RARE_IN_STOCK: RarePick[] = [
  { ...WALLISEROPS, categoryId: "trilobites" },
  { ...fromNode("asaphus-expansus", "Big Russian asaphid with serious desk presence — only a handful listed."), categoryId: "trilobites" },
  { ...fromNode("olenellus-gilberti", "Broad crescent shield from the Cambrian explosion — scarce on eBay."), categoryId: "trilobites" },
  { ...HOPLOSCAPHITES, categoryId: "ammonites" },
];

// Round-2 additions (2026-12-25): genus-level cards, archive same-genus covers
// where available; Crotalocephalus has no archive page -> Wikimedia Commons
// cover (pending self-hosted supplement). Origin/age only where archive-backed.
const CROTALOCEPHALUS = entryPick({
  slug: "crotalocephalus-sp", name: "Crotalocephalus sp.",
  cover: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Crotalocepalus.jpg",
  beauty: "Most complete",
  hook: "Spiny-tailed Moroccan cheirurid — the complete-specimen workhorse.",
  origin: "Morocco", age: "Devonian · ~400 million years ago",
  low: null, high: null, typical: null, ebayQuery: "Crotalocephalus fossil",
});
const HOLLARDOPS = entryPick({
  slug: "hollardops-mesocristata", name: "Hollardops mesocristata",
  cover: "trilobites/hollardops-mesocristata/01.webp", beauty: "Finest detail",
  hook: "Crested Moroccan phacopid with sculptural detail.",
  origin: "Morocco", age: "Devonian · ~400 million years ago",
  low: null, high: null, typical: null, ebayQuery: "Hollardops fossil",
});
const DROTOPS = entryPick({
  slug: "drotops-megalomanicus", name: "Drotops megalomanicus",
  cover: "trilobites/drotops-megalomanicus/01.webp", beauty: "Biggest",
  hook: "A giant warty Moroccan trilobite — pure display presence.",
  origin: "Morocco", age: "Devonian · ~390 million years ago",
  low: null, high: null, typical: null, ebayQuery: "Drotops fossil",
});
const CLEONICERAS = entryPick({
  slug: "cleoniceras-sp", name: "Cleoniceras sp.",
  // Iridescent-nacre Madagascar specimen (archive cleoniceras-besairiei,
  // Wikimedia Commons PD, photo Antonov); self-host copy pending binary bundle.
  cover: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Cleoniceras_besairiei_Collignon_Alb_inf_Madagascar.JPG", beauty: "Best colour",
  hook: "The most-listed ammonite on eBay — polished Madagascar spirals everywhere.",
  origin: "Madagascar", age: "Cretaceous · ~110 million years ago",
  low: null, high: null, typical: null, ebayQuery: "Cleoniceras fossil",
});
const DOUVILLEICERAS = entryPick({
  slug: "douvilleiceras-sp", name: "Douvilleiceras sp.",
  cover: "ammonites/douvilleiceras-nieermeiensis/01.webp", beauty: "Most complete",
  hook: "Chunky tuberculate Cretaceous ammonite, complete and affordable.",
  origin: null, age: "Cretaceous · ~110 million years ago",
  low: null, high: null, typical: null, ebayQuery: "Douvilleiceras fossil",
});
const TRAGOPHYLLOCERAS = entryPick({
  slug: "tragophylloceras-sp", name: "Tragophylloceras sp.",
  cover: "ammonites/tragophylloceras-sp/01.webp", beauty: "Finest detail",
  hook: "Smooth Green Ammonite Beds phylloceratid, elegant and understated.",
  origin: "United Kingdom", age: "Jurassic · ~193 million years ago",
  low: null, high: null, typical: null, ebayQuery: "Tragophylloceras fossil",
});
const DESMOCERAS = entryPick({
  slug: "desmoceras-sp", name: "Desmoceras sp.",
  cover: "ammonites/desmoceras-sp/01.webp", beauty: "Best colour",
  hook: "Smooth polished Cretaceous spiral, often sold as split pairs.",
  origin: null, age: "Cretaceous · ~100 million years ago",
  low: null, high: null, typical: null, ebayQuery: "Desmoceras fossil",
});
const KOSMOCERAS = entryPick({
  slug: "kosmoceras-sp", name: "Kosmoceras sp.",
  cover: "ammonites/kosmoceras-sp/01.webp", beauty: "Finest detail",
  hook: "Ornate Callovian ammonite, frequently in golden pyrite.",
  origin: null, age: "Jurassic · ~165 million years ago",
  low: null, high: null, typical: null, ebayQuery: "Kosmoceras fossil",
});
const MANTELLICERAS = entryPick({
  slug: "mantelliceras-sp", name: "Mantelliceras sp.",
  cover: "ammonites/mantelliceras-sp/01.webp", beauty: "Most complete",
  hook: "Knobbly Cenomanian ammonite from the Moroccan market.",
  origin: null, age: "Cretaceous · ~95 million years ago",
  low: null, high: null, typical: null, ebayQuery: "Mantelliceras fossil",
});

// Shark teeth: sampled species get real bands via SAMPLE; unsampled stay null.
function shark(
  slug: string,
  name: string,
  hook: string,
  age: string,
  beauty?: BeautyLabel,
  origin: string | null = null,
): Pick {
  return applySample({
    slug,
    name,
    cover: `images/shark-teeth/${slug}/01.webp`,
    beauty,
    hook,
    origin,
    age,
    low: null,
    high: null,
    typical: null,
    ebayQuery: `${name.replace(/^Otodus /, "Otodus ")} tooth fossil`,
    listed: null,
  });
}

const MEGALODON = shark("otodus-megalodon", "Otodus megalodon", "The most famous fossil tooth on Earth — a hand-sized serrated blade.", "Miocene · ~15 million years ago", "Biggest");
const OBLIQUUS = shark("otodus-obliquus", "Otodus obliquus", "Where the megalodon lineage starts — Moroccan Eocene classic.", "Eocene · ~50 million years ago", "Most complete", "Morocco");
const ANGUSTIDENS = shark("otodus-angustidens", "Otodus angustidens", "Oligocene giant with side cusplets — the collector's Otodus.", "Oligocene · ~30 million years ago", "Biggest");
const AURICULATUS = shark("otodus-auriculatus", "Otodus auriculatus", "Eocene serrated showpiece, often in warm Moroccan tones.", "Eocene · ~45 million years ago", "Best colour");
const CHUBUTENSIS = shark("otodus-chubutensis", "Otodus chubutensis", "One step from megalodon — near-giant teeth, friendlier prices.", "Miocene · ~20 million years ago", "Biggest");
const HASTALIS = shark("cosmopolitodus-hastalis", "Cosmopolitodus hastalis", "The extinct mako — clean, sharp, endlessly collectable.", "Miocene · ~15 million years ago", "Most complete");
// Helicoprion removed 2026-12-25: zero eBay listings in initial sample (Rarity Radar material).
const CRETOXYRHINA = shark("cretoxyrhina-mantelli", "Cretoxyrhina mantelli", "The ginsu shark that hunted mosasaurs in the Kansas sea.", "Cretaceous · ~90 million years ago", "Most dramatic");
const SCAPANO = shark("scapanorhynchus-texanus", "Scapanorhynchus texanus", "Goblin-shark ancestor with needle teeth — pure silhouette.", "Cretaceous · ~90 million years ago", "Most dramatic");
const STRIATOLAMIA = shark("striatolamia-macrota", "Striatolamia macrota", "Elegant sand-shark tooth, the affordable classic.", "Eocene · ~50 million years ago", "Finest detail");
const HEMIPRISTIS = shark("hemipristis-serra", "Hemipristis serra", "Snaggletooth — serrations like a steak knife.", "Miocene · ~15 million years ago", "Finest detail");
const CRETALAMNA = shark("cretalamna-appendiculata", "Cretalamna appendiculata", "Cretaceous workhorse shark, crisp cusplets.", "Cretaceous · ~90 million years ago", "Finest detail");
const GALEOCERDO = shark("galeocerdo-cuvier", "Galeocerdo cuvier", "Tiger shark tooth — bold serrations, instantly recognisable.", "Miocene · ~15 million years ago", "Finest detail");
const SQUALICORAX = shark("squalicorax-kaupi", "Squalicorax kaupi", "Crow shark of the Western Interior Sea — serrated and everywhere.", "Cretaceous · ~85 million years ago", "Finest detail");
const SANDTIGER = shark("carcharias-taurus", "Carcharias taurus", "Sand tiger — long awl-like teeth, the affordable classic.", "Eocene–Miocene · ~40 million years ago", "Most complete");
const PTYCHODUS = shark("ptychodus-mortoni", "Ptychodus mortoni", "A shell-crushing shark's pavement tooth — unlike any blade.", "Cretaceous · ~90 million years ago", "Most dramatic");

export type Dimension = {
  id: string;
  label: string;
  window?: string; // time-window definition, shown in UI
  blurb: string;
  picks: Pick[]; // ranked: index 0 = #1
};

export type Category = {
  id: string;
  label: string;
  hero: string; // most eye-catching archive specimen, category entry card
  tagline: string;
  dimensions: Dimension[];
};

const POPULAR_BLURB =
  "Ranked by live eBay listing volume — following the crowd is the safest pick. Sampled 2026-12-25.";
const HOTTEST_BLURB =
  "Tracking started 2026-12-25 — until trend data builds, this mirrors listing volume.";

function beautyDims(
  biggest: Pick[],
  dramatic: Pick[],
  complete: Pick[],
  colour: Pick[],
  detail: Pick[],
): Dimension[] {
  return [
    { id: "biggest", label: "Biggest", blurb: "Maximum display presence per dollar.", picks: biggest },
    { id: "dramatic", label: "Most dramatic", blurb: "Shapes nobody forgets — horns, crescents, corkscrews.", picks: dramatic },
    { id: "complete", label: "Most complete", blurb: "Whole animals, minimal restoration risk.", picks: complete },
    { id: "colour", label: "Best colour", blurb: "Colour and contrast that photographs itself.", picks: colour },
    { id: "detail", label: "Finest detail", blurb: "Eyes, ribs and serrations you can study up close.", picks: detail },
  ];
}

// Dinosaur teeth (2026-12-26): picks from the user's eBay tooth survey;
// listed/typical/low from the 2026-12-26 Browse API snapshot via SAMPLE
// (exact-name query, no category filter — see SAMPLE note on scope).
function dino(slug: string, name: string, hook: string, origin: string | null, age: string, listed: number, beauty?: BeautyLabel): Pick {
  return applySample({
    slug, name, cover: `images/dinosaurs/${slug}/cover.webp`, beauty, hook, origin, age,
    low: null, high: null, typical: null,
    ebayQuery: `${name} tooth fossil`, listed,
  });
}
const SPINOSAURUS = dino("spinosaurus", "Spinosaurus", "The most-listed dinosaur tooth on eBay — conical river-monster teeth from Morocco.", "Morocco", "Cretaceous · ~100 million years ago", 2100, "Most dramatic");
const MOSASAUR = dino("mosasaur", "Mosasaur", "The sea lizard that ruled the Cretaceous oceans — teeth everywhere, prices friendly.", "Morocco", "Cretaceous · ~70 million years ago", 675, "Biggest");
const PLIOSAURUS = dino("pliosaurus", "Pliosaurus", "Short-necked pliosaur teeth — chunky, conical, unmistakable.", null, "Jurassic · ~155 million years ago", 421, "Biggest");
const CARCHARODONTOSAURUS = dino("carcharodontosaurus", "Carcharodontosaurus", "Shark-toothed giant of the Sahara — serrated blades bigger than T. rex teeth.", "Morocco", "Cretaceous · ~100 million years ago", 416, "Most dramatic");
const ENCHODUS = dino("enchodus", "Enchodus", "The sabre-toothed herring — needle fangs from the Western Interior Sea.", "USA / Morocco", "Cretaceous · ~85 million years ago", 332, "Finest detail");
const GLOBIDENS = dino("globidens", "Globidens", "A mosasaur with mushroom teeth for crushing shellfish — nothing else looks like it.", "Morocco", "Cretaceous · ~70 million years ago", 219, "Most dramatic");
const TRICERATOPS = dino("triceratops", "Triceratops", "Leaf-shaped chewing teeth from the most famous horned dinosaur.", "Montana, USA", "Cretaceous · ~68 million years ago", 200, "Most complete");
const MOSASAURUS = dino("mosasaurus", "Mosasaurus", "The original mosasaur — recurved teeth from the Maastrichtian seas.", "Morocco", "Cretaceous · ~68 million years ago", 191, "Most complete");
const SAUROPOD = dino("sauropod", "Sauropod", "Pencil teeth from the largest land animals ever — gentle giants, tiny teeth.", null, "Jurassic–Cretaceous", 140, "Biggest");
const TYRANNOSAURUS = dino("tyrannosaurus", "Tyrannosaurus", "Banana-sized bone-crushing teeth — the trophy every collector wants.", "Montana, USA", "Cretaceous · ~68 million years ago", 118, "Most dramatic");
const PROGNATHODON = dino("prognathodon", "Prognathodon", "Robust mosasaur teeth built for hard prey — Moroccan classic.", "Morocco", "Cretaceous · ~70 million years ago", 105, "Most complete");
const SUCHOMIMUS = dino("suchomimus", "Suchomimus", "Crocodile-snouted fish eater — slender conical teeth from Niger.", "Niger", "Cretaceous · ~112 million years ago", 103, "Finest detail");
const MAJUNGASAURUS = dino("majungasaurus", "Majungasaurus", "Madagascar's cannibal abelisaur — curved serrated teeth.", "Madagascar", "Cretaceous · ~70 million years ago", 101, "Best colour");
const AFROVENATOR = dino("afrovenator", "Afrovenator", "Saharan allosaur relative — blade teeth from Niger's Tiouraren Formation.", "Niger", "Jurassic · ~165 million years ago", 73, "Finest detail");
const HADROSAUR = dino("hadrosaur", "Hadrosaur", "Duck-billed dinosaur teeth — hundreds packed in dental batteries.", "Montana, USA", "Cretaceous · ~75 million years ago", 64, "Most complete");
const EDMONTOSAURUS = dino("edmontosaurus", "Edmontosaurus", "The classic hadrosaur — Hell Creek chewing teeth.", "Montana, USA", "Cretaceous · ~68 million years ago", 57, "Best colour");

const DINO_POPULAR = [SPINOSAURUS, MOSASAUR, MOSASAURUS, CARCHARODONTOSAURUS, PLIOSAURUS, ENCHODUS, TRICERATOPS, TYRANNOSAURUS, GLOBIDENS, SAUROPOD, PROGNATHODON, HADROSAUR, SUCHOMIMUS, MAJUNGASAURUS, EDMONTOSAURUS, AFROVENATOR];

export const CATEGORIES: Category[] = [
  {
    id: "trilobites",
    label: "Trilobites",
    hero: "trilobites/dicranurus-monstrosus/06.webp",
    tagline: "Horned, spiny, 500 million years old",
    dimensions: [
      {
        id: "popular",
        label: "Most Popular",
        window: "past 1–2 years",
        blurb: POPULAR_BLURB,
        picks: [
          PHACOPS,
          CROTALOCEPHALUS,
          fromNode("elrathia-kingii", "The classic first trilobite — complete, Cambrian, almost never faked."),
          HOLLARDOPS,
          DROTOPS,
          fromNode("gerastos-granulosus", "Moroccan Devonian colour and enrolment drama for pizza money."),
          fromNode("arctinurus-boltoni", "Spiny lichid showpiece — complete pieces are auction material."),
          fromNode("eldredgeops-rana", "Compound eyes you can count — the trilobite that sold a generation."),
          fromNode("flexicalymene-retrorsa", "Ohio's enrolled trilobite — a fossil that rolled into a ball to survive."),
          fromNode("dicranurus-monstrosus", "Horns like a nightmare — the most theatrical trilobite ever sold."),
          DITOMOPYGE,
          fromNode("itagnostus-interstrictus", "Tiny and perfect, whole every time."),
        ],
      },
      {
        id: "hottest",
        label: "Hottest",
        window: "tracking started 2026-12-25",
        blurb: HOTTEST_BLURB,
        picks: [PHACOPS, CROTALOCEPHALUS, fromNode("elrathia-kingii", "The classic first trilobite — complete, Cambrian, almost never faked."), HOLLARDOPS, DROTOPS, fromNode("gerastos-granulosus", "Moroccan Devonian colour and enrolment drama for pizza money.")],
      },
      ...beautyDims(
        [
          fromNode("asaphus-expansus", "Big Russian asaphid with serious desk presence under $100.", "Biggest"),
          ILLAENUS,
          fromNode("arctinurus-boltoni", "Spiny lichid showpiece — complete pieces are auction material.", "Biggest"),
          fromNode("olenellus-gilberti", "Broad crescent shield, big Cambrian silhouette.", "Biggest"),
          fromNode("flexicalymene-retrorsa", "Chunky enrolled ball with real heft.", "Biggest"),
          DROTOPS,
        ],
        [
          fromNode("dicranurus-monstrosus", "Horns like a nightmare — the most theatrical trilobite ever sold.", "Most dramatic"),
          fromNode("olenellus-gilberti", "Sweeping crescent head shield from the Cambrian explosion itself.", "Most dramatic"),
          fromNode("flexicalymene-retrorsa", "A fossil that rolled into a ball to survive.", "Most dramatic"),
          fromNode("gerastos-granulosus", "Enrolled Moroccan drama for pizza money.", "Most dramatic"),
          fromNode("arctinurus-boltoni", "Spines in every direction — a lichid chandelier.", "Most dramatic"),
          DROTOPS,
        ],
        [
          fromNode("elrathia-kingii", "Complete, Cambrian, almost never faked.", "Most complete"),
          DITOMOPYGE,
          fromNode("itagnostus-interstrictus", "Tiny and perfect, whole every time.", "Most complete"),
          fromNode("flexicalymene-retrorsa", "Complete enrolled specimens are the norm, not the exception.", "Most complete"),
          PHACOPS,
          CROTALOCEPHALUS,
          HOLLARDOPS,
        ],
        [
          fromNode("gerastos-granulosus", "Moroccan Devonian colour against pale matrix.", "Best colour"),
          fromNode("eldredgeops-rana", "Warm Hamilton Group tones, eyes that catch light.", "Best colour"),
          fromNode("elrathia-kingii", "Dark Wheeler Shale contrast, reads from across the room.", "Best colour"),
          fromNode("asaphus-expansus", "Russian limestone contrast, clean and graphic.", "Best colour"),
        ],
        [
          fromNode("eldredgeops-rana", "Count the lenses in its 390-million-year-old compound eyes.", "Finest detail"),
          fromNode("itagnostus-interstrictus", "Minimalist sculpture, flawless surface.", "Finest detail"),
          fromNode("olenellus-gilberti", "Fine crescent ribs and sweeping genal spines.", "Finest detail"),
          fromNode("gerastos-granulosus", "Granulated shell texture up close.", "Finest detail"),
          HOLLARDOPS,
          CROTALOCEPHALUS,
        ],
      ),
    ],
  },
  {
    id: "ammonites",
    label: "Ammonites",
    hero: "ammonites/promicroceras-planicosta/01.webp",
    tagline: "Golden spirals from ancient seas",
    dimensions: [
      {
        id: "popular",
        label: "Most Popular",
        window: "past 1–2 years",
        blurb: POPULAR_BLURB,
        picks: [
          CLEONICERAS,
          DOUVILLEICERAS,
          fromNode("perisphinctes-sp", "The cheapest large ammonite you can buy, by the centimetre."),
          TRAGOPHYLLOCERAS,
          ASTEROCERAS,
          DESMOCERAS,
          KOSMOCERAS,
          CRIOCERATITES,
          MANTELLICERAS,
          fromNode("promicroceras-planicosta", "Golden pyrite ammonite from Lyme Regis, jewellery-grade shine."),
          fromNode("mammites-nodosoides", "Knobbly Moroccan giant, maximum display size per dollar."),
          fromNode("baculites-compressus", "Iridescent mother-of-pearl on a straight-shelled ammonite."),
          HILDOCERAS,
          fromNode("dactylioceras-athleticum", "The Whitby classic — the ammonite shape everyone pictures."),
        ],
      },
      {
        id: "hottest",
        label: "Hottest",
        window: "tracking started 2026-12-25",
        blurb: HOTTEST_BLURB,
        picks: [CLEONICERAS, DOUVILLEICERAS, fromNode("perisphinctes-sp", "The cheapest large ammonite you can buy, by the centimetre."), TRAGOPHYLLOCERAS, ASTEROCERAS, DESMOCERAS],
      },
      ...beautyDims(
        [
          fromNode("mammites-nodosoides", "Knobbly Moroccan giant, maximum display size per dollar.", "Biggest"),
          fromNode("perisphinctes-sp", "The cheapest large ammonite you can buy, by the centimetre.", "Biggest"),
          fromNode("dactylioceras-athleticum", "Solid Whitby whorls with real presence.", "Biggest"),
          fromNode("discoscaphites-conradi", "Chunky finale ammonite from the last seas.", "Biggest"),
          DOUVILLEICERAS,
          MANTELLICERAS,
        ],
        [
          fromNode("eubostrychoceras-sp", "An ammonite that grew into a corkscrew tower. Nothing else looks like it.", "Most dramatic"),
          fromNode("baculites-compressus", "A straight shell that breaks every ammonite rule.", "Most dramatic"),
          fromNode("discoscaphites-conradi", "Hooked body chamber from the final ammonite seas.", "Most dramatic"),
          fromNode("mammites-nodosoides", "Knobs and bulk — a Moroccan boulder with a spiral.", "Most dramatic"),
          CRIOCERATITES,
        ],
        [
          fromNode("dactylioceras-athleticum", "Ribbed, complete, the ammonite shape everyone pictures.", "Most complete"),
          fromNode("promicroceras-planicosta", "Complete golden whorls, jewellery-grade.", "Most complete"),
          fromNode("lytoceras-fimbriatum", "Elegant complete whorls, connoisseur silhouette.", "Most complete"),
          fromNode("discoscaphites-conradi", "Complete with body chamber — the finale form.", "Most complete"),
          CLEONICERAS,
          DOUVILLEICERAS,
          MANTELLICERAS,
        ],
        [
          fromNode("promicroceras-planicosta", "Golden pyrite shine from Lyme Regis.", "Best colour"),
          fromNode("baculites-compressus", "Iridescent mother-of-pearl flash.", "Best colour"),
          fromNode("quenstedtoceras-lamberti", "Shell that shifts colour in the light.", "Best colour"),
          fromNode("lytoceras-fimbriatum", "Warm fringed whorls, subtle and rich.", "Best colour"),
          CLEONICERAS,
          DESMOCERAS,
        ],
        [
          fromNode("lytoceras-fimbriatum", "Fringed, elegant whorls under magnification.", "Finest detail"),
          fromNode("promicroceras-planicosta", "Crisp ribs in solid pyrite.", "Finest detail"),
          fromNode("dactylioceras-athleticum", "Ribbing you can read like a fingerprint.", "Finest detail"),
          fromNode("quenstedtoceras-lamberti", "Fine ornament under iridescent shell.", "Finest detail"),
          TRAGOPHYLLOCERAS,
          KOSMOCERAS,
        ],
      ),
    ],
  },
  {
    id: "shark-teeth",
    label: "Shark Teeth",
    hero: "images/shark-teeth/otodus-megalodon/01.webp",
    tagline: "Megalodon blades, hand-sized",
    dimensions: [
      {
        id: "popular",
        label: "Most Popular",
        window: "past 1–2 years",
        blurb: POPULAR_BLURB,
        picks: [MEGALODON, OBLIQUUS, SQUALICORAX, HEMIPRISTIS, SANDTIGER, HASTALIS, GALEOCERDO, PTYCHODUS, ANGUSTIDENS, CHUBUTENSIS, CRETOXYRHINA, AURICULATUS],
      },
      {
        id: "hottest",
        label: "Hottest",
        window: "tracking started 2026-12-25",
        blurb: HOTTEST_BLURB,
        picks: [MEGALODON, OBLIQUUS, SQUALICORAX, HEMIPRISTIS, SANDTIGER, HASTALIS],
      },
      ...beautyDims(
        [MEGALODON, CHUBUTENSIS, ANGUSTIDENS, AURICULATUS],
        [MEGALODON, CRETOXYRHINA, SCAPANO, HEMIPRISTIS, PTYCHODUS],
        [OBLIQUUS, ANGUSTIDENS, HASTALIS, STRIATOLAMIA, SANDTIGER],
        [MEGALODON, AURICULATUS, OBLIQUUS, HASTALIS],
        [HEMIPRISTIS, CRETALAMNA, SQUALICORAX, STRIATOLAMIA, PTYCHODUS, SANDTIGER],
      ),
    ],
  },
  {
    id: "dinosaur-teeth",
    label: "Dinosaur Teeth",
    hero: "images/dinosaurs/spinosaurus/cover.webp",
    tagline: "T. rex, Spinosaurus & mosasaur teeth",
    dimensions: [
      {
        id: "popular",
        label: "Most Popular",
        window: "past 1–2 years",
        blurb: "Ranked by live eBay tooth listing volume — exact-name search sampled 2026-12-26. Prices not sampled yet; check live listings.",
        picks: DINO_POPULAR,
      },
      {
        id: "hottest",
        label: "Hottest",
        window: "tracking started 2026-12-26",
        blurb: "Tracking started 2026-12-26 — until trend data builds, this mirrors listing volume.",
        picks: DINO_POPULAR.slice(0, 6),
      },
      ...beautyDims(
        [MOSASAUR, PLIOSAURUS, SAUROPOD, TYRANNOSAURUS],
        [SPINOSAURUS, CARCHARODONTOSAURUS, GLOBIDENS, TYRANNOSAURUS],
        [TRICERATOPS, MOSASAURUS, PROGNATHODON, HADROSAUR],
        [MAJUNGASAURUS, EDMONTOSAURUS, GLOBIDENS, TRICERATOPS],
        [ENCHODUS, SUCHOMIMUS, AFROVENATOR, HADROSAUR],
      ),
    ],
  },
];


// Price-band filter (second layer, alongside dimensions).
export type PriceBandDef = { id: string; label: string; min: number; max: number };

export const PRICE_BANDS: PriceBandDef[] = [
  { id: "all", label: "All prices", min: 0, max: Infinity },
  { id: "under25", label: "Under $25", min: 0, max: 25 },
  { id: "25-50", label: "$25–50", min: 25, max: 50 },
  { id: "50-100", label: "$50–100", min: 50, max: 100 },
  { id: "100-300", label: "$100–300", min: 100, max: 300 },
  { id: "300plus", label: "$300+", min: 300, max: Infinity },
];

export function inBand(pick: Pick, band: PriceBandDef): boolean {
  if (band.id === "all") return true;
  // Filter by typical (median) price, not band overlap: a species whose
  // listings span $6–240 but typically sells ~$30 belongs in $25–50 only,
  // otherwise every wide-band species appears in every budget.
  if (pick.typical === null) return false; // no typical price -> hidden when a band is selected
  const typicalValue = Number(pick.typical.replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(typicalValue) || typicalValue <= 0) return false;
  return typicalValue >= band.min && typicalValue < band.max;
}

export const TOP_PICK: Pick = fromNode(
  "eldredgeops-rana",
  "Count the lenses in its 390-million-year-old compound eyes.",
  "Finest detail",
);

// Pick slug -> species detail page, verified against the archive drillable
// sets 2026-12-26 (47 of 50 picks). Cleoniceras sp. / Crotalocephalus sp. /
// Douvilleiceras sp. have no archive detail page yet, so their cards get no
// internal link rather than a 404. Re-verify when the archive supplement lands.
const PICK_DETAIL_HREF: Record<string, string> = {
  "arctinurus-boltoni": "/species/arctinurus-boltoni",
  "asaphus-expansus": "/species/asaphus-expansus",
  "asteroceras-sp": "/ammonites/asteroceras-sp",
  "baculites-compressus": "/ammonites/baculites-compressus",
  "carcharias-taurus": "/shark-teeth/carcharias-taurus",
  "cosmopolitodus-hastalis": "/shark-teeth/cosmopolitodus-hastalis",
  "cretalamna-appendiculata": "/shark-teeth/cretalamna-appendiculata",
  "cretoxyrhina-mantelli": "/shark-teeth/cretoxyrhina-mantelli",
  "crioceratites-sp": "/ammonites/crioceratites-sp",
  "dactylioceras-athleticum": "/ammonites/dactylioceras-athleticum",
  "desmoceras-sp": "/ammonites/desmoceras-sp",
  "dicranurus-monstrosus": "/species/dicranurus-monstrosus",
  "discoscaphites-conradi": "/ammonites/discoscaphites-conradi",
  "ditomopyge-scitula": "/species/ditomopyge-scitula",
  "drotops-megalomanicus": "/species/drotops-megalomanicus",
  "eldredgeops-rana": "/species/eldredgeops-rana",
  "elrathia-kingii": "/species/elrathia-kingii",
  "eubostrychoceras-sp": "/ammonites/eubostrychoceras-sp",
  "flexicalymene-retrorsa": "/species/flexicalymene-retrorsa",
  "galeocerdo-cuvier": "/shark-teeth/galeocerdo-cuvier",
  "gerastos-granulosus": "/species/gerastos-granulosus",
  "hemipristis-serra": "/shark-teeth/hemipristis-serra",
  "hildoceras-bifrons": "/ammonites/hildoceras-bifrons",
  "hollardops-mesocristata": "/species/hollardops-mesocristata",
  "hoploscaphites-nodosus": "/ammonites/hoploscaphites-nodosus",
  "illaenus-sp": "/species/illaenus-sp",
  "itagnostus-interstrictus": "/species/itagnostus-interstrictus",
  "kosmoceras-sp": "/ammonites/kosmoceras-sp",
  "lytoceras-fimbriatum": "/ammonites/lytoceras-fimbriatum",
  "mammites-nodosoides": "/ammonites/mammites-nodosoides",
  "mantelliceras-sp": "/ammonites/mantelliceras-sp",
  "olenellus-gilberti": "/species/olenellus-gilberti",
  "otodus-angustidens": "/shark-teeth/otodus-angustidens",
  "otodus-auriculatus": "/shark-teeth/otodus-auriculatus",
  "otodus-chubutensis": "/shark-teeth/otodus-chubutensis",
  "otodus-megalodon": "/shark-teeth/otodus-megalodon",
  "otodus-obliquus": "/shark-teeth/otodus-obliquus",
  "perisphinctes-sp": "/ammonites/perisphinctes-sp",
  "phacops-sp": "/species/phacops-sp",
  "promicroceras-planicosta": "/ammonites/promicroceras-planicosta",
  "ptychodus-mortoni": "/shark-teeth/ptychodus-mortoni",
  "quenstedtoceras-lamberti": "/ammonites/quenstedtoceras-lamberti",
  "scapanorhynchus-texanus": "/shark-teeth/scapanorhynchus-texanus",
  "squalicorax-kaupi": "/shark-teeth/squalicorax-kaupi",
  "striatolamia-macrota": "/shark-teeth/striatolamia-macrota",
  "tragophylloceras-sp": "/ammonites/tragophylloceras-sp",
  "walliserops-trifurcatus": "/species/walliserops-trifurcatus",
  "spinosaurus": "/dinosaurs/spinosaurus",
  "mosasaur": "/dinosaurs/mosasaur",
  "pliosaurus": "/dinosaurs/pliosaurus",
  "carcharodontosaurus": "/dinosaurs/carcharodontosaurus",
  "enchodus": "/dinosaurs/enchodus",
  "globidens": "/dinosaurs/globidens",
  "triceratops": "/dinosaurs/triceratops",
  "mosasaurus": "/dinosaurs/mosasaurus",
  "sauropod": "/dinosaurs/sauropod",
  "tyrannosaurus": "/dinosaurs/tyrannosaurus",
  "prognathodon": "/dinosaurs/prognathodon",
  "suchomimus": "/dinosaurs/suchomimus",
  "majungasaurus": "/dinosaurs/majungasaurus",
  "afrovenator": "/dinosaurs/afrovenator",
  "hadrosaur": "/dinosaurs/hadrosaur",
  "edmontosaurus": "/dinosaurs/edmontosaurus",
};

export function pickDetailHref(slug: string): string | null {
  return PICK_DETAIL_HREF[slug] ?? null;
}
