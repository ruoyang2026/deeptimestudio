// DEMO ONLY (2026-12-25 user-needs redesign): First Fossil Picker data.
// Species, photos and price bands come from the live collect data
// (lib/collectTrilobites.ts + lib/collectAmmonites.ts, sampled asking
// prices 2026-12-15/16). Beauty labels + hooks are demo editorial picks.
// Seller-reputation lines are placeholders, labelled as demo in the UI.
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
  beauty: BeautyLabel;
  hook: string;
  low: number;
  high: number;
  typical: string;
  priceNote: string; // source/sample honesty line
  ebayQuery: string;
};

const ALL: CollectNode[] = [...COLLECT_NODES, ...AMMONITE_NODES];

function fromNode(
  slug: string,
  beauty: BeautyLabel,
  hook: string,
): Pick {
  const n = ALL.find((x) => x.slug === slug);
  if (!n) throw new Error(`toolsDemo: unknown collect node ${slug}`);
  return {
    slug: n.slug,
    name: n.name,
    cover: n.cover,
    beauty,
    hook,
    low: n.price.low ?? 0,
    high: n.price.high ?? 0,
    typical: n.price.typical,
    priceNote: `${n.price.source}; sampled ${n.price.sampled}`,
    ebayQuery: `${n.name.replace(/ sp\.$/, "")} fossil`,
  };
}

// Two entry picks documented as alternates in collect data (real bands,
// real archive photos); typical not sampled, so range-only.
const ENTRY_PICKS: Pick[] = [
  {
    slug: "ditomopyge-scitula",
    name: "Ditomopyge scitula",
    cover: "trilobites/ditomopyge-scitula/01.webp",
    beauty: "Most complete",
    hook: "One of the last trilobites on Earth — Carboniferous, complete, pocket money.",
    low: 15,
    high: 75,
    typical: "from $15",
    priceNote: "asking prices, complete specimens $15–75 (collect alternate note, 2026-12-16)",
    ebayQuery: "Ditomopyge scitula fossil",
  },
  {
    slug: "illaenus-sp",
    name: "Illaenus sp.",
    cover: "trilobites/illaenus-sp/01.webp",
    beauty: "Biggest",
    hook: "Smooth, chunky Ordovician trilobite — the biggest look per dollar.",
    low: 19,
    high: 99,
    typical: "from $19",
    priceNote: "asking prices, Russian Illaenus $19–99 (collect alternate note, 2026-12-16)",
    ebayQuery: "Illaenus fossil",
  },
];

export type Band = { id: string; label: string; picks: Pick[] };

export const BANDS: Band[] = [
  {
    id: "under25",
    label: "Under $25",
    picks: [
      fromNode("elrathia-kingii", "Most complete", "The classic first trilobite — complete, Cambrian, almost never faked."),
      fromNode("gerastos-granulosus", "Best colour", "Moroccan Devonian colour and enrolment drama for pizza money."),
      ...ENTRY_PICKS,
    ],
  },
  {
    id: "25-50",
    label: "$25–50",
    picks: [
      fromNode("perisphinctes-sp", "Biggest", "The cheapest large ammonite you can buy, by the centimetre."),
      fromNode("itagnostus-interstrictus", "Finest detail", "Tiny, perfect, blind — a 500-million-year-old minimalist sculpture."),
      fromNode("promicroceras-planicosta", "Best colour", "Golden pyrite ammonite from Lyme Regis, jewellery-grade shine."),
      fromNode("olenellus-gilberti", "Most dramatic", "Sweeping crescent head shield from the Cambrian explosion itself."),
    ],
  },
  {
    id: "50-100",
    label: "$50–100",
    picks: [
      fromNode("asaphus-expansus", "Biggest", "Big Russian asaphid with serious desk presence under $100."),
      fromNode("dactylioceras-athleticum", "Most complete", "The Whitby classic — ribbed, complete, the ammonite shape everyone pictures."),
      fromNode("flexicalymene-retrorsa", "Most dramatic", "Ohio's enrolled trilobite — a fossil that rolled into a ball to survive."),
      fromNode("lytoceras-fimbriatum", "Finest detail", "Fringed, elegant whorls — the connoisseur's ammonite silhouette."),
      fromNode("baculites-compressus", "Best colour", "Iridescent mother-of-pearl on a straight-shelled ammonite."),
    ],
  },
  {
    id: "100-300",
    label: "$100–300",
    picks: [
      fromNode("eldredgeops-rana", "Finest detail", "Compound eyes you can count — the trilobite that sold a generation."),
      fromNode("mammites-nodosoides", "Biggest", "Knobbly Moroccan giant, maximum display size per dollar."),
      fromNode("eubostrychoceras-sp", "Most dramatic", "An ammonite that grew into a corkscrew tower. Nothing else looks like it."),
      fromNode("quenstedtoceras-lamberti", "Best colour", "Russian iridescence — shell that shifts colour in the light."),
      fromNode("discoscaphites-conradi", "Most complete", "Finale ammonite from the last seas before the asteroid."),
    ],
  },
  {
    id: "300plus",
    label: "$300+",
    picks: [
      fromNode("arctinurus-boltoni", "Biggest", "Spiny lichid showpiece — complete pieces are auction material."),
      fromNode("dicranurus-monstrosus", "Most dramatic", "Horns like a nightmare — the most theatrical trilobite ever sold."),
      fromNode("kootenia-sp", "Most complete", "Complete spiny Cambrian predator-prey icon from Utah's Spence Shale."),
    ],
  },
];

export const TOP_PICK: Pick = fromNode(
  "eldredgeops-rana",
  "Finest detail",
  "Count the lenses in its 390-million-year-old compound eyes.",
);
