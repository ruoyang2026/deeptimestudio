import bridgeData from "../data/trilobites/bridge.json";

export interface BridgeCard {
  label: string;
  slug: string;
  name: string;
  epoch: string;
  cover: string | null;
  self?: boolean;
}

export interface TaxonomyEntry {
  path: Partial<Record<"order" | "suborder" | "superfamily" | "family" | "genus", string>>;
  bridge?: { level: "family" | "superfamily"; group: string; cards: BridgeCard[] };
}

const entries = (bridgeData as { entries: Record<string, TaxonomyEntry> }).entries;

export function getTaxonomyEntry(slug: string): TaxonomyEntry | null {
  return entries[slug] ?? null;
}
