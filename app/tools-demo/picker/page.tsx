"use client";

// DEMO ONLY: Best Picker — category image cards, then every dimension
// open by default as a Top-4 row with a More drill-down page.
// Most Popular (past 1–2 years) and Hottest (past month) lead.
// Rankings are demo placeholders pending the eBay data research phase.
import { useState } from "react";
import Link from "next/link";
import { CATEGORIES, PRICE_BANDS, inBand } from "../../../lib/toolsDemo";
import PickCard from "../../components/PickCard";

export default function PickerPage() {
  const [catId, setCatId] = useState(CATEGORIES[0].id);
  const [bandId, setBandId] = useState("all");

  const category = CATEGORIES.find((c) => c.id === catId) ?? CATEGORIES[0];
  const band = PRICE_BANDS.find((b) => b.id === bandId) ?? PRICE_BANDS[0];

  return (
    <>
      <section className="td-hero">
        <p className="td-hero__kicker">Best Picker</p>
        <h1>The best fossils to buy, ranked</h1>
        <p className="td-hero__sub">
          Follow the crowd, or follow your eyes — every pick is one click
          from live listings.
        </p>
      </section>

      {/* Layer 1: category image cards */}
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

      {/* Price band filter */}
      <div className="td-bands" role="tablist" aria-label="Budget">
        {PRICE_BANDS.map((b) => (
          <button
            key={b.id}
            type="button"
            role="tab"
            aria-selected={b.id === bandId}
            className={`td-band${b.id === bandId ? " is-active" : ""}`}
            onClick={() => setBandId(b.id)}
          >
            {b.label}
          </button>
        ))}
      </div>

      {/* Every dimension open: one Top-4 row each + More drill-down */}
      {category.dimensions.map((dimension) => {
        const ranked = dimension.picks
          .map((pick, i) => ({ pick, rank: i + 1 }))
          .filter(({ pick }) => inBand(pick, band));
        if (ranked.length === 0) return null;
        return (
          <section
            key={dimension.id}
            className="td-dim-row"
            aria-label={`${category.label} ${dimension.label} ranked picks`}
          >
            <div className="td-dim-row__head">
              <h2>
                {dimension.id === "popular"
                  ? "🔥 "
                  : dimension.id === "hottest"
                    ? "⚡ "
                    : ""}
                {dimension.label}
                {dimension.window ? (
                  <span className="td-dim__window"> {dimension.window}</span>
                ) : null}
              </h2>
              <Link
                className="td-more-btn"
                href={`/tools-demo/picker/${category.id}/${dimension.id}`}
              >
                More →
              </Link>
            </div>
            <p className="td-dim-blurb">{dimension.blurb}</p>
            <div className="td-grid td-grid--row">
              {ranked.slice(0, 4).map(({ pick, rank }) => (
                <PickCard
                  key={`${dimension.id}-${pick.slug}`}
                  pick={pick}
                  rank={rank}
                />
              ))}
            </div>
          </section>
        );
      })}

      <p className="td-footer">
        Demo data note: Most Popular = past 1–2 years, Hottest = past month —
        rankings are demo placeholders pending the live eBay data layer.
        Shark teeth prices are not sampled yet and are never invented here.
      </p>
    </>
  );
}
