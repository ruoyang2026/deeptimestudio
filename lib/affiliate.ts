// Affiliate + eBay data layer interface (redesign 2026-12-25).
// DEMO PHASE: only the link builder is live. Listing/price-trend/rarity/
// seller data require a dedicated eBay research phase (API sampling
// pipeline) — types below reserve the shape so UI components built now
// do not change when real data lands. Do not fabricate values for these.

export const EPN_CAMPID = "5339291962";

/** eBay Partner Network search link for a species/query. */
export function ebaySearchUrl(query: string): string {
  return `https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(query)}&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=${EPN_CAMPID}&toolid=10001&mkevt=1`;
}

/** One sampled price observation (asking or sold, always labelled). */
export type PriceSample = {
  speciesSlug: string;
  sampledAt: string; // ISO date — time attribute is the value
  kind: "asking" | "sold";
  low: number;
  typical: number;
  high: number;
  sampleSize: number;
  source: string;
};

/** Price trend verdict for Price Checker (needs >=2 samples over time). */
export type PriceTrend = {
  speciesSlug: string;
  direction: "rising" | "falling" | "flat" | "insufficient-data";
  verdict: string; // e.g. "Buy now — typical up 18% in 60 days"
  samples: PriceSample[];
};

/** Rare-species new-listing alert for Rarity Radar. */
export type RarityAlert = {
  speciesSlug: string;
  listedAt: string; // ISO timestamp of the new listing
  lastSeenMonthsAgo: number | null; // null = never seen in sampling
  listingTitle: string;
  price: number;
  ebayUrl: string;
};

/** Seller reputation reference shown beside recommendations (no judgement
 *  of authenticity — facts only, decision stays with the buyer). */
export type SellerReputation = {
  sellerName: string;
  feedbackPercent: number | null;
  feedbackCount: number | null;
  complaintsNote: string | null;
  checkedAt: string;
};
