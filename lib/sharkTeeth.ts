import speciesDb from "../data/shark-teeth/species.json";
import { SITE_URL } from "./site";

export type SharkImage = {
  src: string;
  original: string;
  page_url: string;
  source: string;
  license: string;
  attribution: string;
  width: number | null;
  height: number | null;
  title: string;
  note: string;
};

export type SharkTaxon = {
  id: string;
  slug: string;
  scientific_name: string;
  common_name: string;
  synonyms: string[];
  tier: number;
  genus: string;
  author: string;
  extant: boolean;
  age: string;
  age_ma: (number | null)[];
  pbdb_occurrences: number | null;
  pbdb_id: string;
  diagnosis: string;
  distribution: string;
  images: SharkImage[];
  cover: string;
};

type DbShape = { total_taxa: number; total_photos: number; species: SharkTaxon[] };

const db = speciesDb as unknown as DbShape;
export const sharkTeeth: SharkTaxon[] = db.species;
export const SHARK_TOTAL = db.total_taxa;
export const SHARK_PHOTOS = db.total_photos;

export function getSharkBySlug(slug: string): SharkTaxon | undefined {
  return sharkTeeth.find((t) => t.slug === slug);
}

export function getSharkPrevNext(slug: string) {
  const i = sharkTeeth.findIndex((t) => t.slug === slug);
  return {
    prev: i > 0 ? sharkTeeth[i - 1] : null,
    next: i >= 0 && i < sharkTeeth.length - 1 ? sharkTeeth[i + 1] : null,
  };
}

export function searchSharkTeeth(q: string): SharkTaxon[] {
  const needle = q.trim().toLowerCase();
  if (!needle) return sharkTeeth;
  return sharkTeeth.filter((t) =>
    [t.scientific_name, t.common_name, t.genus, t.age, ...t.synonyms]
      .join(" ")
      .toLowerCase()
      .includes(needle)
  );
}

export function sharkImageAlt(
  t: SharkTaxon,
  photo?: { index: number; total: number },
): string {
  const base = `${t.scientific_name}${t.common_name ? ` (${t.common_name})` : ""} fossil shark tooth specimen`;
  return photo && photo.total > 1
    ? `${base} photo ${photo.index + 1} of ${photo.total}.`
    : `${base} photo.`;
}

export { SITE_URL, SITE_NAME } from "./site";
