"use client";

// Homepage shelf (2026-12-25): the homepage is a shop shelf, not an
// intro page — goal: most buy clicks happen right here. Category tabs
// switch the Most Popular Top 4; Below Typical surfaces sampled low
// prices far under the typical price; Rare & Just Listed mirrors the
// Rarity Radar watchlist with its check timestamp; Hottest mirrors
// volume until the weekly snapshot series is long enough (tracking
// started 2026-12-25, labelled honestly).
import { useState } from "react";
import Link from "next/link";
import { CATEGORIES, ebaySearchUrl, type Pick } from "../../lib/toolsDemo";
import PickCard from "./PickCard";

function typicalValue(pick: Pick): number | null {
  if (pick.typical === null) return null;
  const v = Number(pick.typical.replace(/[^0-9.]/g, ""));
  return Number.isFinite(v) && v > 0 ? v : null;
}

// Below Typical: sampled low price far under typical (ratio-sorted).
// Only species with a sampled low + typical qualify — never invented.
const BELOW_TYPICAL: { pick: Pick; ratio: number }[] = (() => {
  const seen = new Map<string, Pick>();
  for (const cat of CATEGORIES) {
    const popular = cat.dimensions.find((d) => d.id === "popular");
    for (const pick of popular?.picks ?? []) {
      if (!seen.has(pick.slug)) seen.set(pick.slug, pick);
    }
  }
  return [...seen.values()]
    .flatMap((pick) => {
      const typical = typicalValue(pick);
      if (pick.low === null || typical === null) return [];
      const ratio = pick.low / typical;
      return ratio <= 0.35 ? [{ pick, ratio }] : [];
    })
    .sort((a, b) => a.ratio - b.ratio)
    .slice(0, 4);
})();

// Rare & Just Listed: Rarity Radar watchlist (0 listings at last check).
const RARE_WATCH = [
  {
    name: "Kootenia",
    note: "Cambrian trilobite, a collection-path classic — zero genuine listings at last check.",
    query: "Kootenia fossil",
    cover: "/trilobites/kootenia-yui/01.webp",
  },
  {
    name: "Helicoprion",
    note: "The spiral-toothed Permian shark relative. Tooth whorls surface rarely and sell fast.",
    query: "Helicoprion fossil",
    cover: "/images/shark-teeth/helicoprion-bessonowi/01.webp",
  },
  {
    name: "Terataspis grandis",
    note: "Giant spiny Devonian trilobite from New York — no listings at last check.",
    query: "Terataspis grandis fossil",
    cover: "/trilobites/terataspis-grandis/02.webp",
  },
];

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

      {/* First screen shelf: Most Popular Top 4 */}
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

      {/* Bargain zone: below typical + rare watch */}
      <section className="td-dim-row" aria-label="Below typical price">
        <div className="td-dim-row__head">
          <h2>💸 Below Typical</h2>
          <Link className="td-more-btn" href="/tools/price-checker">
            Price Checker →
          </Link>
        </div>
        <p className="td-dim-blurb">
          Entry listings sampled far under the typical price — the bargain
          end of each species. Asking prices, sampled 2026-12-25.
        </p>
        <div className="td-grid td-grid--row">
          {BELOW_TYPICAL.map(({ pick }) => (
            <PickCard
              key={pick.slug}
              pick={pick}
              dealLabel={`from $${pick.low} vs typical ${pick.typical}`}
            />
          ))}
        </div>
      </section>

      <section className="td-dim-row" aria-label="Rare fossils watchlist">
        <div className="td-dim-row__head">
          <h2>💎 Rare &amp; Just Listed</h2>
          <Link className="td-more-btn" href="/tools/rarity-radar">
            Rarity Radar →
          </Link>
        </div>
        <p className="td-dim-blurb">
          The species that almost never appear. Zero live listings at last
          check — re-checked weekly, so a sudden listing shows up here
          with its timestamp.
        </p>
        <div className="td-grid td-grid--row">
          {RARE_WATCH.map((w) => (
            <article key={w.name} className="td-card">
              <div className="td-card__img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.cover} alt={`${w.name} fossil specimen`} loading="lazy" />
              </div>
              <div className="td-card__body">
                <h3 className="td-card__name"><em>{w.name}</em></h3>
                <p className="td-card__hook">{w.note}</p>
                <p className="td-card__listed">
                  0 listed · last checked 2026-12-25 · weekly tracking running
                </p>
                <a
                  className="td-ebay-btn"
                  href={ebaySearchUrl(w.query)}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                >
                  Check eBay →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Hottest + full rankings entry */}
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
    </>
  );
}
