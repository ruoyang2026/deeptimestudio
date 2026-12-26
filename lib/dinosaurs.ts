import speciesDb from "../data/dinosaurs/species.json";
import { SITE_URL } from "./site";

export type DinoImage = {
  src: string;
  kind: "cover" | "restoration" | "tooth";
  page_url: string;
  source: string;
  license: string;
  attribution: string;
  title: string;
  note: string;
};

export type DinoTaxon = {
  id: string;
  slug: string;
  name: string;
  name_zh: string;
  group: string; // Theropod / Sauropod / Herbivorous dinosaur / Mesozoic marine reptile ...
  age: string;
  distribution: string;
  diet: string;
  length: string;
  intro: string;
  listed: number; // eBay tooth listings sampled 2026-12-26
  cover: string;
  images: DinoImage[];
};

type DbShape = { total_taxa: number; total_photos: number; species: DinoTaxon[] };

const db = speciesDb as unknown as DbShape;
export const dinosaurs: DinoTaxon[] = db.species;
export const DINO_TOTAL = db.total_taxa;
export const DINO_PHOTOS = db.total_photos;

export function getDinoBySlug(slug: string): DinoTaxon | undefined {
  return dinosaurs.find((t) => t.slug === slug);
}

export function getDinoPrevNext(slug: string) {
  const i = dinosaurs.findIndex((t) => t.slug === slug);
  return {
    prev: i > 0 ? dinosaurs[i - 1] : null,
    next: i >= 0 && i < dinosaurs.length - 1 ? dinosaurs[i + 1] : null,
  };
}

export function searchDinosaurs(q: string): DinoTaxon[] {
  const needle = q.trim().toLowerCase();
  if (!needle) return dinosaurs;
  return dinosaurs.filter((t) =>
    [t.name, t.group, t.age, t.distribution, t.diet].join(" ").toLowerCase().includes(needle)
  );
}

export function dinoImageAlt(t: DinoTaxon): string {
  return `${t.name} restoration with fossil tooth photo.`;
}

export { SITE_URL, SITE_NAME } from "./site";
