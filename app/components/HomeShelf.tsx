"use client";

// Homepage shelf (2026-12-25): the homepage is a shop shelf, not an
// intro page — goal: most buy clicks happen right here. Order per user:
// Hottest first, Discount second (sampled low far under typical,
// eBay link sorted cheapest-first), then Most Popular and Rare (only
// species with listings > 0; zero-listing watchlist lives on Rarity
// Radar). Hottest mirrors volume until the weekly snapshot series is
// long enough (tracking started 2026-12-25, labelled honestly).
// Filter: All (default) / Trilobites / Ammonites / Shark Teeth controls
// ALL four rows. All mixes categories (Hottest/Most Popular = top 4 by
// listed volume across categories; Discount keeps per-category groups;
// Rare mixes in-stock scarce species). A single category switches every
// row to that category only — short rows stay short, never padded.
import { useState } from "react";
import Link from "next/link";
import { CATEGORIES, RARE_IN_STOCK, discountListing, type Pick } from "../../lib/toolsDemo";
import PickCard from "./PickCard";

function typicalValue(pick: Pick): number | null {
  if (pick.typical === null) return null;
  const v = Number(pick.typical.replace(/[^0-9.]/g, ""));
  return Number.isFinite(v) && v > 0 ? v : null;
}

// Discount — Must See: per category, only the 1–2 best discounts
// (sampled low / typical ratio, smallest first) from that category's
// Most Popular pool — max 6 cards total, never one category hogging
// the row. Only species with a sampled low + typical qualify and the
// ratio must be <= 0.35 — never invented, a category with fewer
// qualifiers simply shows fewer. Card links open eBay sorted price
// low→high (_sop=15) so the user lands straight on the cheap listings.
const DISCOUNT_GROUPS: {
  categoryId: string;
  categoryLabel: string;
  deals: { pick: Pick; ratio: number }[];
}[] = CATEGORIES.map((cat) => {
  const popular = cat.dimensions.find((d) => d.id === "popular");
  const seen = new Map<string, Pick>();
  for (const pick of popular?.picks ?? []) {
    if (!seen.has(pick.slug)) seen.set(pick.slug, pick);
  }
  const deals = [...seen.values()]
    .flatMap((pick) => {
      const typical = typicalValue(pick);
      if (pick.low === null || typical === null) return [];
      const ratio = pick.low / typical;
      return ratio <= 0.35 ? [{ pick, ratio }] : [];
    })
    .sort((a, b) => a.ratio - b.ratio)
    .slice(0, 2);
  return { categoryId: cat.id, categoryLabel: cat.label, deals };
}).filter((g) => g.deals.length > 0);

export default function HomeShelf() {
  const [catId, setCatId] = useState<string>("all");
  const isAll = catId === "all";
  const category = CATEGORIES.find((c) => c.id === catId) ?? null;
  const scopeLabel = isAll ? "All categories" : category!.label;

  // Hottest / Most Popular: single category = that category's ranked
  // picks; All = cross-category top 4 by sampled listed volume (dedupe
  // by slug; unsampled picks with listed=null rank last).
  const rankedTop4 = (dimId: string): Pick[] => {
    if (!isAll) {
      const dim = category!.dimensions.find((d) => d.id === dimId);
      return (dim?.picks ?? []).slice(0, 4);
    }
    const seen = new Map<string, Pick>();
    for (const cat of CATEGORIES) {
      const dim = cat.dimensions.find((d) => d.id === dimId);
      for (const pick of dim?.picks ?? []) {
        if (!seen.has(pick.slug)) seen.set(pick.slug, pick);
      }
    }
    return [...seen.values()]
      .sort((a, b) => (b.listed ?? -1) - (a.listed ?? -1))
      .slice(0, 4);
  };
  const hottestPicks = rankedTop4("hottest");
  const popularPicks = rankedTop4("popular");

  // Discount: All = 4 cards, one row — best deal per category (3) plus
  // the smallest-ratio runner-up across categories (1); single category
  // = that category's best deals only.
  const discountPicks = isAll
    ? (() => {
        const best = DISCOUNT_GROUPS.map((g) => ({
          group: g,
          deal: g.deals[0],
        }));
        const runnerUp = DISCOUNT_GROUPS.flatMap((g) =>
          g.deals.slice(1).map((deal) => ({ group: g, deal })),
        ).sort((a, b) => a.deal.ratio - b.deal.ratio)[0];
        return runnerUp ? [...best, runnerUp] : best;
      })()
    : DISCOUNT_GROUPS.filter((g) => g.categoryId === catId).flatMap((g) =>
        g.deals.map((deal) => ({ group: g, deal })),
      );

  // Rare: All = mixed in-stock scarce; single category = that category
  // only (may be empty — shown honestly, never padded).
  const rarePicks = isAll
    ? RARE_IN_STOCK
    : RARE_IN_STOCK.filter((p) => p.categoryId === catId);

  return (
    <>
      <section className="td-hero td-hero--compact">
        <h1>Best Tools for Shopping Fossils</h1>
        <p className="td-hero__sub">
          The fossil shopping toolkit: what to buy, what to pay, and where
          it&rsquo;s listed right now — across 3,924 species with photos.
        </p>
      </section>

      {/* Category tabs: All (default) + three categories; controls all rows */}
      <div className="td-cat-cards td-cat-cards--home" role="tablist" aria-label="Category">
        <button
          type="button"
          role="tab"
          aria-selected={isAll}
          className={`td-cat-card${isAll ? " is-active" : ""}`}
          onClick={() => setCatId("all")}
        >
          {/* Decorative collage: empty alt is intentional — the button is
              labelled "All" and each category image is described on its
              own tab below. */}
          <span className="td-cat-card__collage" aria-hidden="true">
            {CATEGORIES.map((c) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={c.id} src={`/${c.hero}`} alt="" loading="lazy" decoding="async" />
            ))}
          </span>
          <span className="td-cat-card__label">All</span>
          <span className="td-cat-card__tagline">Best of every category</span>
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={c.id === catId}
            className={`td-cat-card${c.id === catId ? " is-active" : ""}`}
            onClick={() => setCatId(c.id)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/${c.hero}`} alt={`${c.label} fossil specimen`} loading="lazy" decoding="async" />
            <span className="td-cat-card__label">{c.label}</span>
            <span className="td-cat-card__tagline">{c.tagline}</span>
          </button>
        ))}
      </div>

      {/* First row: Hottest Top 4 */}
      <section className="td-dim-row" aria-label={`${scopeLabel} hottest`}>
        <div className="td-dim-row__head">
          <h2>⚡ Hottest <span className="td-dim__window">tracking started 2026-12-25</span></h2>
          <Link className="td-more-btn" href="/tools/best-picker">
            See all rankings →
          </Link>
        </div>
        <p className="td-dim-blurb">
          Weekly price and listing tracking started 2026-12-25 — until the
          trend series builds, Hottest mirrors listing volume.
        </p>
        <div className="td-grid td-grid--row">
          {hottestPicks.map((pick, i) => (
            <PickCard key={pick.slug} pick={pick} rank={i + 1} />
          ))}
        </div>
      </section>

      {/* Second row: Discount — Must See, cheapest listings first */}
      <section className="td-dim-row" aria-label="Discount fossils, must see">
        <div className="td-dim-row__head">
          <h2>💸 Discount — Must See</h2>
          <Link className="td-more-btn" href="/tools/price-checker">
            Price Checker →
          </Link>
        </div>
        <p className="td-dim-blurb">
          The best entry-price deals — sampled far under
          the typical price. Buttons open eBay sorted cheapest first —
          grab the low end before it goes. Asking prices, sampled
          2026-12-25.
        </p>
        <div className="td-grid td-grid--row">
          {discountPicks.map(({ group, deal: { pick } }) => (
            <PickCard
              key={pick.slug}
              pick={pick}
              dealLabel={`${group.categoryLabel} · from $${pick.low} vs typical ${pick.typical}`}
              ebaySort="price-asc"
              listing={discountListing(pick.slug)}
            />
          ))}
        </div>
      </section>

      {/* Third row: Most Popular Top 4 */}
      <section className="td-dim-row" aria-label={`${scopeLabel} most popular`}>
        <div className="td-dim-row__head">
          <h2>🔥 Most Popular <span className="td-dim__window">past 1–2 years</span></h2>
          <Link className="td-more-btn" href={isAll ? "/tools/best-picker" : `/tools/best-picker/${category!.id}/popular`}>
            See all →
          </Link>
        </div>
        <p className="td-dim-blurb">
          Ranked by live eBay listing volume — following the crowd is the
          safest pick. Sampled 2026-12-25.
        </p>
        <div className="td-grid td-grid--row">
          {popularPicks.map((pick, i) => (
            <PickCard key={pick.slug} pick={pick} rank={i + 1} />
          ))}
        </div>
      </section>

      {/* Rare but buyable: listed > 0 only */}
      <section className="td-dim-row" aria-label="Rare fossils with live listings">
        <div className="td-dim-row__head">
          <h2>💎 Rare &amp; Listed Now</h2>
          <Link className="td-more-btn" href="/tools/rarity-radar">
            Rarity Radar →
          </Link>
        </div>
        <p className="td-dim-blurb">
          Scarce species that actually have live listings right now —
          counts checked 2026-12-25, re-checked weekly.
        </p>
        {rarePicks.length === 0 ? (
          <p className="td-empty">
            No scarce {scopeLabel.toLowerCase()} with live listings in the
            2026-12-25 sample — re-checked weekly on Rarity Radar.
          </p>
        ) : (
        <div className="td-grid td-grid--row">
          {rarePicks.map((pick) => (
            <PickCard
              key={pick.slug}
              pick={pick}
              dealLabel={`Only ${pick.listed} listed · checked 2026-12-25`}
            />
          ))}
        </div>
        )}
      </section>
    </>
  );
}
