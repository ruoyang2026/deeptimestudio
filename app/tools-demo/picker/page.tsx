"use client";

// DEMO ONLY: Best Picker — category × dimension × price band.
// Most Popular (past 1–2 years) and Hottest (past month) lead.
// Rankings are demo placeholders pending the eBay data research phase.
import { useState } from "react";
import { CATEGORIES, PRICE_BANDS, inBand } from "../../../lib/toolsDemo";
import PickCard from "../../components/PickCard";

export default function PickerPage() {
  const [catId, setCatId] = useState(CATEGORIES[0].id);
  const [dimId, setDimId] = useState("popular");
  const [bandId, setBandId] = useState("all");

  const category = CATEGORIES.find((c) => c.id === catId) ?? CATEGORIES[0];
  const dimension =
    category.dimensions.find((d) => d.id === dimId) ?? category.dimensions[0];
  const band = PRICE_BANDS.find((b) => b.id === bandId) ?? PRICE_BANDS[0];
  const ranked = dimension.picks
    .map((pick, i) => ({ pick, rank: i + 1 }))
    .filter(({ pick }) => inBand(pick, band));

  return (
    <>
      <section className="td-hero">
        <p className="td-hero__kicker">Best Picker</p>
        <h1>The best fossils to buy, ranked</h1>
        <p className="td-hero__sub">
          Start with what everyone is buying: Most Popular over the past 1–2
          years, Hottest in the past month. Then filter by looks and budget.
          Every pick links to live eBay listings.
        </p>
      </section>

      {/* Layer 1: category */}
      <div className="td-cats" role="tablist" aria-label="Category">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={c.id === catId}
            className={`td-cat${c.id === catId ? " is-active" : ""}`}
            onClick={() => setCatId(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Layer 2: dimension (Most Popular / Hottest first) */}
      <div className="td-dims" role="tablist" aria-label="Ranking dimension">
        {category.dimensions.map((d) => (
          <button
            key={d.id}
            type="button"
            role="tab"
            aria-selected={d.id === dimension.id}
            className={`td-dim${d.id === dimension.id ? " is-active" : ""}${
              d.id === "popular" || d.id === "hottest" ? " td-dim--hot" : ""
            }`}
            onClick={() => setDimId(d.id)}
          >
            {d.id === "popular" ? "🔥 " : d.id === "hottest" ? "⚡ " : ""}
            {d.label}
            {d.window ? <span className="td-dim__window">{d.window}</span> : null}
          </button>
        ))}
      </div>

      {/* Layer 2b: price band filter */}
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

      <p className="td-dim-blurb">
        <strong>
          {category.label} · {dimension.label}
          {dimension.window ? ` (${dimension.window})` : ""}
        </strong>{" "}
        — {dimension.blurb}
      </p>

      {ranked.length > 0 ? (
        <section
          className="td-grid"
          aria-label={`${category.label} ${dimension.label} ranked picks`}
        >
          {ranked.map(({ pick, rank }) => (
            <PickCard key={`${dimension.id}-${pick.slug}`} pick={pick} rank={rank} />
          ))}
        </section>
      ) : (
        <p className="td-empty">
          No ranked picks in this price band yet — prices for this category
          are still being sampled. Try “All prices”.
        </p>
      )}

      <p className="td-footer">
        Demo data note: Most Popular = past 1–2 years, Hottest = past month —
        rankings are demo placeholders from our Dec 2026 collector price
        sampling and market-presence notes, pending the live eBay data layer
        (listings, sales velocity, price trends, seller reputation). Shark
        teeth prices are not sampled yet and are never invented here.
      </p>
    </>
  );
}
