"use client";

import Link from "next/link";
import { COLLECT_NODES, RANKED_NODES, nodeRank } from "../../lib/collectTrilobites";
import { useOwned } from "./TrilobiteTree";

const STAGE_TITLES: Record<number, string> = {
  1: "Stage 1 — Starter (train your eye)",
  2: "Stage 2 — Core (complete the main orders)",
  3: "Stage 3 — Advanced (rarity and the finale)",
};

export default function CollectChecklist() {
  const { owned, toggle } = useOwned();
  const pct = Math.round((owned.length / COLLECT_NODES.length) * 100);

  return (
    <section className="collect-checklist" aria-label="Collection checklist">
      <div className="collect-checklist__head">
        <h2>Your collection path checklist</h2>
        <p>
          {owned.length} of {COLLECT_NODES.length} nodes collected · {pct}%
          {pct === 100 ? " — full tree. Trilobite Master." : ""}
        </p>
        <div className="collect-progress" aria-hidden="true">
          <div className="collect-progress__bar" style={{ width: `${pct}%` }} />
        </div>
      </div>
      {[1, 2, 3].map((stage) => (
        <div key={stage}>
          <h3>{STAGE_TITLES[stage]}</h3>
          <ul className="collect-checklist__list">
            {RANKED_NODES.filter((n) => n.stage === stage).map((n) => (
              <li key={n.slug} className={owned.includes(n.slug) ? "is-owned" : ""}>
                <label>
                  <input
                    type="checkbox"
                    checked={owned.includes(n.slug)}
                    onChange={() => toggle(n.slug)}
                  />
                  <span className="collect-checklist__rank">#{nodeRank(n.slug)}</span>
                  <Link href={`/collect/trilobites/${n.slug}`}>
                    <em>{n.name}</em>
                  </Link>
                  <span className="collect-checklist__order">{n.order}</span>
                  <span className="collect-checklist__price">
                    {n.price.low != null
                      ? `$${n.price.low}–$${n.price.high}`
                      : "see card"}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <button type="button" className="collect-print-btn" onClick={() => window.print()}>
        Print checklist
      </button>
    </section>
  );
}
