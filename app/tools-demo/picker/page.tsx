"use client";

// DEMO ONLY: First Fossil Picker — budget bands × beauty-labelled picks.
// Candidates/prices are placeholders from existing collect price-band data,
// pending the eBay data research phase.
import { useState } from "react";
import { BANDS } from "../../../lib/toolsDemo";
import PickCard from "../../components/PickCard";

export default function PickerPage() {
  const [bandId, setBandId] = useState(BANDS[1].id); // $25–50 default
  const band = BANDS.find((b) => b.id === bandId) ?? BANDS[0];

  return (
    <>
      <section className="td-hero">
        <p className="td-hero__kicker">First Fossil Picker</p>
        <h1>What should your first fossil be?</h1>
        <p className="td-hero__sub">
          Pick a budget. Every candidate wins on something you can see —
          biggest, most dramatic, most complete, best colour, finest detail.
          Prices are sampled asking bands; the button takes you to live eBay
          listings.
        </p>
      </section>

      <div className="td-bands" role="tablist" aria-label="Budget">
        {BANDS.map((b) => (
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

      <section className="td-grid" aria-label={`${band.label} picks`}>
        {band.picks.map((pick) => (
          <PickCard key={pick.slug} pick={pick} />
        ))}
      </section>

      <p className="td-footer">
        Demo data note: candidates and price bands come from our Dec 2026
        collector price sampling and are placeholders for the full eBay data
        layer (live listings, price trends, seller reputation) now in
        research.
      </p>
    </>
  );
}
