// eBay Browse API snapshot data layer (phase 1, 2026-12-27).
// Build-time read of data/ebay-snapshots.json (weekly GitHub Actions
// sampling) — replaces the hand-copied SAMPLE table in toolsDemo.ts.
// listed = snapshot total for the exact-name query; typical = median
// asking USD; low = cheapest fixed-price listing, omitted for slugs in
// LOW_EXCLUDED where the cheapest listing failed the 2026-12-26 hand
// check (parts/fragments, wrong species, generic title, mixed lot).
import snapshotDb from "../data/ebay-snapshots.json";
import { EPN_CAMPID } from "./affiliate";

type Listing = {
  title: string | null;
  price: number | null;
  itemId: string | null;
  url: string | null;
  buyingOptions: string[];
  itemEndDate?: string | null;
};
export type SizeBand = {
  label: string;
  count: number;
  median: number | null;
  lowFixed: number | null;
};
type SpeciesSample = {
  query: string;
  total: number | null;
  low: number | null;
  lowFixed: number | null;
  median: number | null;
  high: number | null;
  lowestListing: Listing | null;
  lowestFixedListing: Listing | null;
  sizeBands?: { sized: number; bands: Record<string, SizeBand> };
};
type Snapshot = { date: string; species: Record<string, SpeciesSample> };

const snapshots = (snapshotDb as { snapshots: Snapshot[] }).snapshots
  .slice()
  .sort((a, b) => a.date.localeCompare(b.date));
export const LATEST_SNAPSHOT = snapshots[snapshots.length - 1] ?? null;
const PREVIOUS_SNAPSHOT = snapshots[snapshots.length - 2] ?? null;
export const SNAPSHOT_DATE = LATEST_SNAPSHOT?.date ?? null;
export const SNAPSHOT_WEEKS = snapshots.length;

// Cheapest listing failed hand check 2026-12-26 — never show a from-price.
const LOW_EXCLUDED = new Set([
  "phacops-sp", "otodus-megalodon", "otodus-auriculatus",
  "otodus-chubutensis", "tyrannosaurus", "drotops-megalomanicus",
  "discoscaphites-conradi", "hoploscaphites-nodosus",
  "ptychodus-mortoni", "spinosaurus",
]);

export type Sample = { listed: number; label?: string; low?: number; median: number; high?: number };

export const SAMPLE: Record<string, Sample> = {};
for (const [slug, s] of Object.entries(LATEST_SNAPSHOT?.species ?? {})) {
  if (s.total === null || s.median === null) continue;
  SAMPLE[slug] = {
    listed: s.total,
    median: Math.round(s.median),
    ...(s.high !== null ? { high: Math.round(s.high) } : {}),
    ...(!LOW_EXCLUDED.has(slug) && s.lowFixed !== null
      ? { low: Math.ceil(s.lowFixed) }
      : {}),
  };
}

/** Week-over-week typical-price trend; null until two snapshots exist. */
export function priceTrend(slug: string): { pct: number; arrow: string } | null {
  const cur = LATEST_SNAPSHOT?.species[slug]?.median;
  const prev = PREVIOUS_SNAPSHOT?.species[slug]?.median;
  if (cur == null || prev == null || prev <= 0) return null;
  const pct = Math.round(((cur - prev) / prev) * 100);
  return { pct, arrow: pct > 2 ? "↑" : pct < -2 ? "↓" : "→" };
}

/** Cheapest genuine fixed-price listing for Discount cards, ePN-tagged. */
export function discountListing(
  slug: string,
): { title: string; price: number; url: string; endsAt: string | null } | null {
  if (LOW_EXCLUDED.has(slug)) return null;
  const l = LATEST_SNAPSHOT?.species[slug]?.lowestFixedListing;
  if (!l?.url || !l.title || l.price === null) return null;
  const sep = l.url.includes("?") ? "&" : "?";
  return {
    title: l.title,
    price: l.price,
    url: `${l.url}${sep}mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=${EPN_CAMPID}&toolid=10001&mkevt=1`,
    endsAt: l.itemEndDate ?? null,
  };
}

/** Tooth price by size band from the latest snapshot (titles stating a
 *  size only). Null until a snapshot with size bands exists — the page
 *  shows nothing rather than estimated band prices. */
export function sizeBands(
  slug: string,
): { sized: number; bands: SizeBand[] } | null {
  const sb = LATEST_SNAPSHOT?.species[slug]?.sizeBands;
  if (!sb || sb.sized === 0) return null;
  const order = ["lt1", "1to2", "2to3", "3plus"];
  const bands = order
    .map((k) => sb.bands[k])
    .filter((b): b is SizeBand => !!b && b.median !== null);
  return bands.length ? { sized: sb.sized, bands } : null;
}
