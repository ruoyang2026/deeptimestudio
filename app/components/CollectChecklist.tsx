"use client";

import Link from "next/link";
import { COLLECT_NODES, RANKED_NODES, type CollectNode } from "../../lib/collectTrilobites";
import { useOwned, OWNED_KEY } from "./TrilobiteTree";

const STAGE_TITLES: Record<number, string> = {
  1: "Stage 1 — Starter (train your eye)",
  2: "Stage 2 — Core (complete the main orders)",
  3: "Stage 3 — Advanced (rarity and the finale)",
};

export default function CollectChecklist({
  nodes = COLLECT_NODES,
  ranked = RANKED_NODES,
  ownedKey = OWNED_KEY,
  basePath = "/collect/trilobites",
  completeTitle = "Trilobite Master",
  stageTitles = STAGE_TITLES,
}: {
  nodes?: CollectNode[];
  ranked?: CollectNode[];
  ownedKey?: string;
  basePath?: string;
  completeTitle?: string;
  stageTitles?: Record<number, string>;
} = {}) {
  const { owned, toggle } = useOwned(ownedKey);
  const ownedCount = owned.filter((slug) =>
    nodes.some((n) => n.slug === slug),
  ).length;
  const pct = Math.round((ownedCount / nodes.length) * 100);

  return (
    <section className="collect-checklist" aria-label="Collection checklist">
      <div className="collect-checklist__head">
        <h2>Your collection path checklist</h2>
        <p>
          {ownedCount} of {nodes.length} nodes collected · {pct}%
          {pct === 100 ? ` — full tree. ${completeTitle}.` : ""}
        </p>
        <div className="collect-progress" aria-hidden="true">
          <div
            className={`collect-progress__bar${pct === 0 ? " is-empty" : ""}`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
      {[1, 2, 3].map((stage) => (
        <div key={stage}>
          <h3>{stageTitles[stage]}</h3>
          <ul className="collect-checklist__list">
            {ranked.filter((n) => n.stage === stage).map((n) => (
              <li key={n.slug} className={owned.includes(n.slug) ? "is-owned" : ""}>
                <label>
                  <input
                    type="checkbox"
                    checked={owned.includes(n.slug)}
                    onChange={() => toggle(n.slug)}
                  />
                  <span className="collect-checklist__rank">#{ranked.findIndex((r) => r.slug === n.slug) + 1}</span>
                  <Link href={`${basePath}/${n.slug}`}>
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
