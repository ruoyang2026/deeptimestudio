"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  COLLECT_NODES,
  TRILOBITE_ORDERS,
  nodeRank,
} from "../../lib/collectTrilobites";

export const OWNED_KEY = "collect-trilobites-owned";

export function useOwned(key: string = OWNED_KEY) {
  const [owned, setOwned] = useState<string[]>([]);
  useEffect(() => {
    try {
      setOwned(JSON.parse(localStorage.getItem(key) || "[]"));
    } catch {
      setOwned([]);
    }
    const onStorage = () => {
      try {
        setOwned(JSON.parse(localStorage.getItem(key) || "[]"));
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
  }, [key]);
  const toggle = (slug: string) => {
    setOwned((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : [...prev, slug];
      localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new Event("collect-owned-changed"));
      return next;
    });
  };
  return { owned, toggle };
}

const W = 1040;
// 70px rows: node photo (r=24) + name label below (baseline +39) must clear
// the next row's photo top (ROW_H - 24 = +46) so labels are never occluded.
const ROW_H = 70;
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
  const nodesByOrder = new Map<string, typeof COLLECT_NODES>();
  for (const n of COLLECT_NODES) {
    const arr = nodesByOrder.get(n.order) ?? [];
    arr.push(n);
    nodesByOrder.set(n.order, arr);
  }

  return (
    <div className="collect-tree-wrap">
      <svg
        className="collect-tree"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Trilobite evolutionary tree with collection path nodes"
      >
        <defs>
          {COLLECT_NODES.map((n) => (
            <clipPath key={n.slug} id={`clip-${n.slug}`}>
              <circle r="21" />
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
        <text x={W - 2} y={H - 8} textAnchor="end" className="collect-tree__ma">
          252 Ma · extinction
        </text>

        {TRILOBITE_ORDERS.map((o, i) => {
          const cy = TOP + i * ROW_H + ROW_H / 2;
          const nodes = nodesByOrder.get(o.order) ?? [];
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
                className={nodes.length ? "collect-tree__branch collect-tree__branch--path" : "collect-tree__branch"}
              />
              <circle cx={x(o.fromMa)} cy={cy} r="3.5" className="collect-tree__origin" />
              {nodes.map((node) => {
                const isOwned = owned.includes(node.slug);
                return (
                <Link key={node.slug} href={`/collect/trilobites/${node.slug}`} aria-label={`${node.name}, rank ${nodeRank(node.slug)} buying card`}>
                  <g transform={`translate(${x(node.ma)},${cy})`} className="collect-tree__node">
                    <circle r="24" className={isOwned ? "collect-tree__ring collect-tree__ring--owned" : "collect-tree__ring"} />
                    <image
                      href={`/${node.cover}`}
                      x="-21"
                      y="-21"
                      width="42"
                      height="42"
                      preserveAspectRatio="xMidYMid slice"
                      clipPath={`url(#clip-${node.slug})`}
                    />
                    <circle cx="18" cy="-18" r="10" className="collect-tree__rank-bg" />
                    <text x="18" y="-14.5" textAnchor="middle" className="collect-tree__rank">
                      {nodeRank(node.slug)}
                    </text>
                    <title>{`${node.name} — ${node.order}, rank #${nodeRank(node.slug)}${isOwned ? " (in your collection)" : ""}`}</title>
                    <text y="39" textAnchor="middle" className="collect-tree__node-name">
                      {node.name}
                    </text>
                  </g>
                </Link>
                );
              })}
            </g>
          );
        })}
      </svg>
      <p className="collect-tree__legend">
        Branch length = order&apos;s approximate geological range. Photo nodes are the
        10 collection-path species (number = recommendation rank). Hover a node for its name, click for
        its buying card; tick it off in the checklist below and the ring turns gold.
        Branch counts sum to 923: 60 further archive species are
        order-uncertain and not plotted (1,169 total). Harpetida (4 archive
        species; the buyable Scotoharpes perradiatus has no license-clean
        photo and is not in the archive), Trinucleida and Olenida keep
        their branches without a node in the 10-node path — Trinucleida is
        the first expansion candidate, with buyable Cryptolithus bellulus
        already in the archive.
      </p>
    </div>
  );
}
