"use client";

// Homepage shelf (2026-12-25): the homepage is a shop shelf, not an
// intro page — goal: most buy clicks happen right here. Order per user:
// Hottest first, Discount second (sampled low far under typical,
// eBay link sorted cheapest-first), then Most Popular and Rare (only
// species with listings > 0; zero-listing watchlist lives on Rarity
// Radar). Hottest mirrors volume until the weekly snapshot series is
// long enough (tracking started 2026-12-25, labelled honestly).
import { useState } from "react";
import Link from "next/link";
import { CATEGORIES, RARE_IN_STOCK, type Pick } from "../../lib/toolsDemo";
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
  const [catId, setCatId] = useState(CATEGORIES[0].id);
  const category = CATEGORIES.find((c) => c.id === catId) ?? CATEGORIES[0];
  const popular = category.dimensions.find((d) => d.id === "popular");
  const hottest = category.dimensions.find((d) => d.id === "hottest");

  return (
    <>
      <section className="td-hero td-hero--compact">
        <h1>Best Tools for Shopping Fossils</h1>
        <p className="td-hero__sub">
          The fossil shopping toolkit: what to buy, what to pay, and where
          it&rsquo;s listed right now — across 3,392 species with photos.
        </p>
      </section>

      {/* Category tabs */}
      <div className="td-cat-cards" role="tablist" aria-label="Category">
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
            <img src={`/${c.hero}`} alt={`${c.label} fossil specimen`} />
            <span className="td-cat-card__label">{c.label}</span>
            <span className="td-cat-card__tagline">{c.tagline}</span>
          </button>
        ))}
      </div>

      {/* First row: Hottest Top 4 */}
      <section className="td-dim-row" aria-label={`${category.label} hottest`}>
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
          {(hottest?.picks ?? []).slice(0, 4).map((pick, i) => (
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
          The best entry-price deals in each category — sampled far under
          the typical price. Buttons open eBay sorted cheapest first —
          grab the low end before it goes. Asking prices, sampled
          2026-12-25.
        </p>
        <div className="td-discount-groups">
          {DISCOUNT_GROUPS.map((group) => (
            <div key={group.categoryId} className="td-discount-group">
              <h3 className="td-discount-group__label">
                {group.categoryLabel}
              </h3>
              {group.deals.map(({ pick }) => (
                <PickCard
                  key={pick.slug}
                  pick={pick}
                  dealLabel={`${group.categoryLabel} · from $${pick.low} vs typical ${pick.typical}`}
                  ebaySort="price-asc"
                />
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Third row: Most Popular Top 4 */}
      <section className="td-dim-row" aria-label={`${category.label} most popular`}>
        <div className="td-dim-row__head">
          <h2>🔥 Most Popular <span className="td-dim__window">past 1–2 years</span></h2>
          <Link className="td-more-btn" href={`/tools/best-picker/${category.id}/popular`}>
            See all →
          </Link>
        </div>
        <p className="td-dim-blurb">
          Ranked by live eBay listing volume — following the crowd is the
          safest pick. Sampled 2026-12-25.
        </p>
        <div className="td-grid td-grid--row">
          {(popular?.picks ?? []).slice(0, 4).map((pick, i) => (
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
        <div className="td-grid td-grid--row">
          {RARE_IN_STOCK.map((pick) => (
            <PickCard
              key={pick.slug}
              pick={pick}
              dealLabel={`Only ${pick.listed} listed · checked 2026-12-25`}
            />
          ))}
        </div>
      </section>
    </>
  );
}
