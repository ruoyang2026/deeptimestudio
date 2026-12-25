// DEMO ONLY (2026-12-25 user-needs redesign): Best Picker data.
// Structure: category (Trilobites / Ammonites / Shark Teeth) × dimension.
// Most Popular (past 1–2 years) and Hottest (past month) lead, per user
// direction — follow the crowd is the safest pick. NO real heat data yet:
// popular/hottest orderings are demo placeholders from collect rankings +
// market presence notes, labelled demo in the UI. No sales numbers invented.
// Prices: collect sampled asking bands (2026-12-15/16) where they exist;
// shark teeth have no sampled bands yet -> price pending, never invented.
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
};

const ALL: CollectNode[] = [...COLLECT_NODES, ...AMMONITE_NODES];

function fromNode(slug: string, hook: string, beauty?: BeautyLabel): Pick {
  const n = ALL.find((x) => x.slug === slug);
  if (!n) throw new Error(`toolsDemo: unknown collect node ${slug}`);
  return {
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
  };
}

function entryPick(p: Pick): Pick {
  return p;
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

// Shark teeth: archive species, no sampled price bands yet.
function shark(
  slug: string,
  name: string,
  hook: string,
  age: string,
  beauty?: BeautyLabel,
  origin: string | null = null,
): Pick {
  return {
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
  };
}

const MEGALODON = shark("otodus-megalodon", "Otodus megalodon", "The most famous fossil tooth on Earth — a hand-sized serrated blade.", "Miocene · ~15 million years ago", "Biggest");
const OBLIQUUS = shark("otodus-obliquus", "Otodus obliquus", "Where the megalodon lineage starts — Moroccan Eocene classic.", "Eocene · ~50 million years ago", "Most complete", "Morocco");
const ANGUSTIDENS = shark("otodus-angustidens", "Otodus angustidens", "Oligocene giant with side cusplets — the collector's Otodus.", "Oligocene · ~30 million years ago", "Biggest");
const AURICULATUS = shark("otodus-auriculatus", "Otodus auriculatus", "Eocene serrated showpiece, often in warm Moroccan tones.", "Eocene · ~45 million years ago", "Best colour");
const CHUBUTENSIS = shark("otodus-chubutensis", "Otodus chubutensis", "One step from megalodon — near-giant teeth, friendlier prices.", "Miocene · ~20 million years ago", "Biggest");
const HASTALIS = shark("cosmopolitodus-hastalis", "Cosmopolitodus hastalis", "The extinct mako — clean, sharp, endlessly collectable.", "Miocene · ~15 million years ago", "Most complete");
const HELICOPRION = shark("helicoprion-bessonowi", "Helicoprion bessonowi", "A buzzsaw whorl of teeth — the strangest shark that ever lived.", "Permian · ~280 million years ago", "Most dramatic");
const CRETOXYRHINA = shark("cretoxyrhina-mantelli", "Cretoxyrhina mantelli", "The ginsu shark that hunted mosasaurs in the Kansas sea.", "Cretaceous · ~90 million years ago", "Most dramatic");
const SCAPANO = shark("scapanorhynchus-texanus", "Scapanorhynchus texanus", "Goblin-shark ancestor with needle teeth — pure silhouette.", "Cretaceous · ~90 million years ago", "Most dramatic");
const STRIATOLAMIA = shark("striatolamia-macrota", "Striatolamia macrota", "Elegant sand-shark tooth, the affordable classic.", "Eocene · ~50 million years ago", "Finest detail");
const HEMIPRISTIS = shark("hemipristis-serra", "Hemipristis serra", "Snaggletooth — serrations like a steak knife.", "Miocene · ~15 million years ago", "Finest detail");
const CRETALAMNA = shark("cretalamna-appendiculata", "Cretalamna appendiculata", "Cretaceous workhorse shark, crisp cusplets.", "Cretaceous · ~90 million years ago", "Finest detail");
const SQUALICORAX = shark("squalicorax-kaupi", "Squalicorax kaupi", "Crow shark of the Western Interior Sea.", "Cretaceous · ~85 million years ago", "Finest detail");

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
  "What collectors have actually been buying — following the crowd is the safest pick.";
const HOTTEST_BLURB =
  "Surging right now. Catch the wave before prices follow.";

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
          fromNode("elrathia-kingii", "The classic first trilobite — complete, Cambrian, almost never faked."),
          fromNode("eldredgeops-rana", "Compound eyes you can count — the trilobite that sold a generation."),
          fromNode("gerastos-granulosus", "Moroccan Devonian colour and enrolment drama for pizza money."),
          fromNode("flexicalymene-retrorsa", "Ohio's enrolled trilobite — a fossil that rolled into a ball to survive."),
          fromNode("olenellus-gilberti", "Sweeping crescent head shield from the Cambrian explosion itself."),
          fromNode("asaphus-expansus", "Big Russian asaphid with serious desk presence."),
          fromNode("itagnostus-interstrictus", "Tiny, perfect, blind — a 500-million-year-old minimalist sculpture."),
          fromNode("dicranurus-monstrosus", "Horns like a nightmare — the most theatrical trilobite ever sold."),
        ],
      },
      {
        id: "hottest",
        label: "Hottest",
        window: "past month",
        blurb: HOTTEST_BLURB,
        picks: [
          fromNode("gerastos-granulosus", "Moroccan material is moving fast — enrolled pieces go first."),
          fromNode("eldredgeops-rana", "Eye lenses are trending again; complete Hamilton pieces sell on sight."),
          fromNode("flexicalymene-retrorsa", "Enrolled Ohio trilobites are having a moment."),
          fromNode("elrathia-kingii", "The evergreen beginner pick, surging with gift season."),
          fromNode("asaphus-expansus", "Russian asaphids — big look, still under $100."),
          fromNode("dicranurus-monstrosus", "Showpiece horns; good ones rarely sit listed long."),
        ],
      },
      ...beautyDims(
        [
          fromNode("asaphus-expansus", "Big Russian asaphid with serious desk presence under $100.", "Biggest"),
          ILLAENUS,
          fromNode("arctinurus-boltoni", "Spiny lichid showpiece — complete pieces are auction material.", "Biggest"),
          fromNode("olenellus-gilberti", "Broad crescent shield, big Cambrian silhouette.", "Biggest"),
          fromNode("flexicalymene-retrorsa", "Chunky enrolled ball with real heft.", "Biggest"),
        ],
        [
          fromNode("dicranurus-monstrosus", "Horns like a nightmare — the most theatrical trilobite ever sold.", "Most dramatic"),
          fromNode("olenellus-gilberti", "Sweeping crescent head shield from the Cambrian explosion itself.", "Most dramatic"),
          fromNode("flexicalymene-retrorsa", "A fossil that rolled into a ball to survive.", "Most dramatic"),
          fromNode("gerastos-granulosus", "Enrolled Moroccan drama for pizza money.", "Most dramatic"),
          fromNode("arctinurus-boltoni", "Spines in every direction — a lichid chandelier.", "Most dramatic"),
        ],
        [
          fromNode("elrathia-kingii", "Complete, Cambrian, almost never faked.", "Most complete"),
          DITOMOPYGE,
          fromNode("itagnostus-interstrictus", "Tiny and perfect, whole every time.", "Most complete"),
          fromNode("flexicalymene-retrorsa", "Complete enrolled specimens are the norm, not the exception.", "Most complete"),
          fromNode("kootenia-sp", "Complete spiny Cambrian icon from Utah's Spence Shale.", "Most complete"),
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
          fromNode("dactylioceras-athleticum", "The Whitby classic — the ammonite shape everyone pictures."),
          fromNode("promicroceras-planicosta", "Golden pyrite ammonite from Lyme Regis, jewellery-grade shine."),
          fromNode("perisphinctes-sp", "The cheapest large ammonite you can buy, by the centimetre."),
          fromNode("baculites-compressus", "Iridescent mother-of-pearl on a straight-shelled ammonite."),
          fromNode("mammites-nodosoides", "Knobbly Moroccan giant, maximum display size per dollar."),
          fromNode("quenstedtoceras-lamberti", "Russian iridescence — shell that shifts colour in the light."),
        ],
      },
      {
        id: "hottest",
        label: "Hottest",
        window: "past month",
        blurb: HOTTEST_BLURB,
        picks: [
          fromNode("promicroceras-planicosta", "Pyrite gold is the gift-season look."),
          fromNode("baculites-compressus", "Rainbow nacre photographs itself — social-media fuel."),
          fromNode("dactylioceras-athleticum", "Whitby classics never sit still."),
          fromNode("quenstedtoceras-lamberti", "Iridescent Russian material, surging interest."),
          fromNode("eubostrychoceras-sp", "Corkscrew ammonites are the weird-is-beautiful wave."),
        ],
      },
      ...beautyDims(
        [
          fromNode("mammites-nodosoides", "Knobbly Moroccan giant, maximum display size per dollar.", "Biggest"),
          fromNode("perisphinctes-sp", "The cheapest large ammonite you can buy, by the centimetre.", "Biggest"),
          fromNode("dactylioceras-athleticum", "Solid Whitby whorls with real presence.", "Biggest"),
          fromNode("discoscaphites-conradi", "Chunky finale ammonite from the last seas.", "Biggest"),
        ],
        [
          fromNode("eubostrychoceras-sp", "An ammonite that grew into a corkscrew tower. Nothing else looks like it.", "Most dramatic"),
          fromNode("baculites-compressus", "A straight shell that breaks every ammonite rule.", "Most dramatic"),
          fromNode("discoscaphites-conradi", "Hooked body chamber from the final ammonite seas.", "Most dramatic"),
          fromNode("mammites-nodosoides", "Knobs and bulk — a Moroccan boulder with a spiral.", "Most dramatic"),
        ],
        [
          fromNode("dactylioceras-athleticum", "Ribbed, complete, the ammonite shape everyone pictures.", "Most complete"),
          fromNode("promicroceras-planicosta", "Complete golden whorls, jewellery-grade.", "Most complete"),
          fromNode("lytoceras-fimbriatum", "Elegant complete whorls, connoisseur silhouette.", "Most complete"),
          fromNode("discoscaphites-conradi", "Complete with body chamber — the finale form.", "Most complete"),
        ],
        [
          fromNode("promicroceras-planicosta", "Golden pyrite shine from Lyme Regis.", "Best colour"),
          fromNode("baculites-compressus", "Iridescent mother-of-pearl flash.", "Best colour"),
          fromNode("quenstedtoceras-lamberti", "Shell that shifts colour in the light.", "Best colour"),
          fromNode("lytoceras-fimbriatum", "Warm fringed whorls, subtle and rich.", "Best colour"),
        ],
        [
          fromNode("lytoceras-fimbriatum", "Fringed, elegant whorls under magnification.", "Finest detail"),
          fromNode("promicroceras-planicosta", "Crisp ribs in solid pyrite.", "Finest detail"),
          fromNode("dactylioceras-athleticum", "Ribbing you can read like a fingerprint.", "Finest detail"),
          fromNode("quenstedtoceras-lamberti", "Fine ornament under iridescent shell.", "Finest detail"),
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
        picks: [MEGALODON, OBLIQUUS, ANGUSTIDENS, CHUBUTENSIS, AURICULATUS, HASTALIS],
      },
      {
        id: "hottest",
        label: "Hottest",
        window: "past month",
        blurb: HOTTEST_BLURB,
        picks: [MEGALODON, HELICOPRION, CRETOXYRHINA, CHUBUTENSIS, HASTALIS],
      },
      ...beautyDims(
        [MEGALODON, CHUBUTENSIS, ANGUSTIDENS, AURICULATUS],
        [HELICOPRION, MEGALODON, CRETOXYRHINA, SCAPANO],
        [OBLIQUUS, ANGUSTIDENS, HASTALIS, STRIATOLAMIA],
        [MEGALODON, AURICULATUS, OBLIQUUS, HASTALIS],
        [HEMIPRISTIS, CRETALAMNA, SQUALICORAX, STRIATOLAMIA],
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
  if (pick.low === null || pick.high === null) return false; // unsampled price
  return pick.low <= band.max && pick.high >= band.min;
}

export const TOP_PICK: Pick = fromNode(
  "eldredgeops-rana",
  "Count the lenses in its 390-million-year-old compound eyes.",
  "Finest detail",
);
