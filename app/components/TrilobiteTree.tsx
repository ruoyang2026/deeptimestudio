"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  COLLECT_NODES,
  TRILOBITE_ORDERS,
  nodeRank,
} from "../../lib/collectTrilobites";

export const OWNED_KEY = "collect-trilobites-owned";

export function useOwned() {
  const [owned, setOwned] = useState<string[]>([]);
  useEffect(() => {
    try {
      setOwned(JSON.parse(localStorage.getItem(OWNED_KEY) || "[]"));
    } catch {
      setOwned([]);
    }
    const onStorage = () => {
      try {
        setOwned(JSON.parse(localStorage.getItem(OWNED_KEY) || "[]"));
      } catch {
        /* ignore */
      }
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("collect-owned-changed", onStorage);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("collect-owned-changed", onStorage);
    };
  }, []);
  const toggle = (slug: string) => {
    setOwned((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : [...prev, slug];
      localStorage.setItem(OWNED_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event("collect-owned-changed"));
      return next;
    });
  };
  return { owned, toggle };
}

const W = 1040;
const ROW_H = 46;
const TOP = 64;
const LEFT = 168;
const RIGHT = 24;
const MA_OLD = 541;
const MA_YOUNG = 252;

function x(ma: number) {
  return LEFT + ((MA_OLD - ma) / (MA_OLD - MA_YOUNG)) * (W - LEFT - RIGHT);
}

const PERIODS = [
  { name: "Cambrian", from: 541, to: 485 },
  { name: "Ordovician", from: 485, to: 444 },
  { name: "Silurian", from: 444, to: 419 },
  { name: "Devonian", from: 419, to: 359 },
  { name: "Carboniferous", from: 359, to: 299 },
  { name: "Permian", from: 299, to: 252 },
];

export default function TrilobiteTree() {
  const { owned } = useOwned();
  const H = TOP + TRILOBITE_ORDERS.length * ROW_H + 34;
  const nodeByOrder = new Map(COLLECT_NODES.map((n) => [n.order, n]));

  return (
    <div className="collect-tree-wrap">
      <svg
        className="collect-tree"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Trilobite evolutionary tree with collection path nodes"
      >
        <defs>
          <linearGradient id="collectTrunk" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d97706" />
            <stop offset="55%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#7c2d12" />
          </linearGradient>
          {COLLECT_NODES.map((n) => (
            <clipPath key={n.slug} id={`clip-${n.slug}`}>
              <circle r="17" />
            </clipPath>
          ))}
        </defs>

        {PERIODS.map((p, i) => (
          <g key={p.name}>
            <rect
              x={x(p.from)}
              y={TOP - 30}
              width={x(p.to) - x(p.from)}
              height={H - TOP + 4}
              className={i % 2 ? "collect-tree__band collect-tree__band--alt" : "collect-tree__band"}
            />
            <text x={(x(p.from) + x(p.to)) / 2} y={TOP - 38} textAnchor="middle" className="collect-tree__period">
              {p.name}
            </text>
            <text x={x(p.from)} y={H - 8} textAnchor="middle" className="collect-tree__ma">
              {p.from} Ma
            </text>
          </g>
        ))}
        <text x={x(252)} y={H - 8} textAnchor="middle" className="collect-tree__ma">
          252 Ma · extinction
        </text>

        {/* trunk */}
        <path
          d={`M ${x(541)} ${TOP + 10} C ${x(520)} ${TOP + 60}, ${x(500)} ${H - 90}, ${x(252)} ${H - 52}`}
          fill="none"
          stroke="url(#collectTrunk)"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.55"
        />

        {TRILOBITE_ORDERS.map((o, i) => {
          const cy = TOP + i * ROW_H + ROW_H / 2;
          const node = nodeByOrder.get(o.order);
          const isOwned = node ? owned.includes(node.slug) : false;
          return (
            <g key={o.order}>
              <text x={LEFT - 12} y={cy - 2} textAnchor="end" className="collect-tree__order">
                {o.order}
              </text>
              <text x={LEFT - 12} y={cy + 13} textAnchor="end" className="collect-tree__coverage">
                {o.archiveSpecies} spp. in archive
              </text>
              <line
                x1={x(o.fromMa)}
                x2={x(o.toMa)}
                y1={cy}
                y2={cy}
                className={node ? "collect-tree__branch collect-tree__branch--path" : "collect-tree__branch"}
              />
              <circle cx={x(o.fromMa)} cy={cy} r="3.5" className="collect-tree__origin" />
              {node ? (
                <Link href={`/collect/trilobites/${node.slug}`}>
                  <g transform={`translate(${x(node.ma)},${cy})`} className="collect-tree__node">
                    <circle r="20" className={isOwned ? "collect-tree__ring collect-tree__ring--owned" : "collect-tree__ring"} />
                    <image
                      href={`/${node.cover}`}
                      x="-17"
                      y="-17"
                      width="34"
                      height="34"
                      preserveAspectRatio="xMidYMid slice"
                      clipPath={`url(#clip-${node.slug})`}
                    />
                    <circle cx="15" cy="-15" r="9" className="collect-tree__rank-bg" />
                    <text x="15" y="-11.5" textAnchor="middle" className="collect-tree__rank">
                      {nodeRank(node.slug)}
                    </text>
                    <title>{`${node.name} — ${node.order}, rank #${nodeRank(node.slug)}${isOwned ? " (in your collection)" : ""}`}</title>
                  </g>
                </Link>
              ) : null}
            </g>
          );
        })}
      </svg>
      <p className="collect-tree__legend">
        Branch length = order&apos;s approximate geological range. Photo nodes are the
        10 collection-path species (number = recommendation rank). Click a node for
        its buying card; tick it off in the checklist below and the ring turns gold.
      </p>
    </div>
  );
}
