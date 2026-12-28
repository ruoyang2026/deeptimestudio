// Dinosaur detail-page facts (P0+P1, 2026-12-28): parsed age/length,
// PBDB + Wikidata enrichment (data/dinosaurs/enrichment.json, fetched by
// scripts/fetch-dino-enrichment.mjs), contemporaries for internal links.
// Missing enrichment fields stay missing — pages omit them.
import enrichmentDb from "../data/dinosaurs/enrichment.json";
import { dinosaurs, type DinoTaxon } from "./dinosaurs";

export type DinoEnrichment = {
  taxonName: string;
  pbdb?: {
    id: string;
    attribution: string | null;
    occurrences: number | null;
    classification: string[];
    firstAgeMa: number | null;
    lastAgeMa: number | null;
  };
  occurrences?: {
    sampled: number;
    coords: [number, number][];
    formations: { formation: string; count: number }[];
    countries: { code: string; count: number }[];
  };
  wikidata?: {
    massKg: [number, number] | null;
    heightM: [number, number] | null;
    lengthM: [number, number] | null;
    authors: string[];
    years: number[];
  };
};

const taxa = (enrichmentDb as unknown as { taxa: Record<string, DinoEnrichment> }).taxa;
export const ENRICHMENT_FETCHED_AT = (enrichmentDb as unknown as { fetchedAt: string }).fetchedAt;

export function dinoEnrichment(slug: string): DinoEnrichment | null {
  return taxa[slug] ?? null;
}

/** "~68–66 Ma" / "~160 Ma" -> [older, younger] in Ma, or null. */
export function ageRangeMa(t: DinoTaxon): [number, number] | null {
  const nums = [...t.age.matchAll(/(\d+(?:\.\d+)?)\s*(?:–|-)?\s*(\d+(?:\.\d+)?)?\s*Ma/g)];
  if (!nums.length) return null;
  const values = nums.flatMap((m) => [m[1], m[2]].filter(Boolean).map(Number));
  return [Math.max(...values), Math.min(...values)];
}

/** "~8–9 m" -> [8, 9]; "~12 m" -> [12, 12]. */
export function lengthRangeM(t: DinoTaxon): [number, number] | null {
  const m = t.length.match(/(\d+(?:\.\d+)?)(?:\s*[–-]\s*(\d+(?:\.\d+)?))?\s*m/);
  if (!m) return null;
  const a = Number(m[1]);
  const b = m[2] ? Number(m[2]) : a;
  return [Math.min(a, b), Math.max(a, b)];
}

export const mToFt = (m: number) => m * 3.28084;

export function formatRange(
  range: [number, number] | null | undefined,
  unit: string,
  digits = 0,
): string | null {
  if (!range) return null;
  const fmt = (n: number) =>
    n.toLocaleString("en-US", { maximumFractionDigits: digits });
  return range[0] === range[1]
    ? `${fmt(range[0])} ${unit}`
    : `${fmt(range[0])}–${fmt(range[1])} ${unit}`;
}

/** Same-time / same-place internal links: age-range overlap first,
 *  shared distribution country as tiebreak, then same group. */
export function contemporaries(t: DinoTaxon, limit = 6): DinoTaxon[] {
  const range = ageRangeMa(t);
  const places = new Set(
    t.distribution.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean),
  );
  const scored = dinosaurs
    .filter((s) => s.slug !== t.slug)
    .map((s) => {
      const r = ageRangeMa(s);
      const overlap =
        range && r ? Math.max(0, Math.min(range[0], r[0]) - Math.max(range[1], r[1])) : 0;
      const sharedPlace = s.distribution
        .split(",")
        .some((p) => places.has(p.trim().toLowerCase()));
      return {
        s,
        score: overlap * 2 + (sharedPlace ? 5 : 0) + (s.group === t.group ? 1 : 0),
        overlap,
      };
    })
    .filter((x) => x.overlap > 0)
    .sort((a, b) => b.score - a.score || b.s.listed - a.s.listed);
  const picked = scored.slice(0, limit).map((x) => x.s);
  if (picked.length < limit) {
    for (const s of dinosaurs) {
      if (picked.length >= limit) break;
      if (s.slug !== t.slug && s.group === t.group && !picked.includes(s)) picked.push(s);
    }
  }
  return picked;
}
