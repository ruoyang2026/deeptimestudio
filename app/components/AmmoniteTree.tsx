"use client";

import Link from "next/link";
import {
  AMMONITE_BRANCHES,
  AMMONITE_NODES,
  ammoniteNodeRank,
} from "../../lib/collectAmmonites";
import { useOwned } from "./TrilobiteTree";

export const AMMONITE_OWNED_KEY = "collect-ammonites-owned";

const W = 1040;
// 70px rows (trilobite lesson): node photo r=24 + name label baseline +39
// must clear next row photo top (+46) so labels are never occluded.
const ROW_H = 70;
const TOP = 64;
const LEFT = 228;
const RIGHT = 24;
const MA_OLD = 420;
const MA_YOUNG = 66;

function x(ma: number) {
  return LEFT + ((MA_OLD - ma) / (MA_OLD - MA_YOUNG)) * (W - LEFT - RIGHT);
}

const PERIODS = [
  { name: "Devonian", from: 419, to: 359 },
  { name: "Carboniferous", from: 359, to: 299 },
  { name: "Permian", from: 299, to: 252 },
  { name: "Triassic", from: 252, to: 201 },
  { name: "Jurassic", from: 201, to: 145 },
  { name: "Cretaceous", from: 145, to: 66 },
];

export default function AmmoniteTree() {
  const { owned } = useOwned(AMMONITE_OWNED_KEY);
  const H = TOP + AMMONITE_BRANCHES.length * ROW_H + 34;
  const nodeByBranch = new Map(AMMONITE_NODES.map((n) => [n.order, n]));

  return (
    <div className="collect-tree-wrap">
      <svg
        className="collect-tree"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Ammonite evolutionary tree with collection path nodes"
      >
        <defs>
          {AMMONITE_NODES.map((n) => (
            <clipPath key={n.slug} id={`amm-clip-${n.slug}`}>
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
          66 Ma · extinction
        </text>

        {AMMONITE_BRANCHES.map((b, i) => {
          const cy = TOP + i * ROW_H + ROW_H / 2;
          const node = nodeByBranch.get(b.branch);
          const isOwned = node ? owned.includes(node.slug) : false;
          return (
            <g key={b.branch}>
              <text x={LEFT - 12} y={cy - 2} textAnchor="end" className="collect-tree__order">
                {b.branch}
              </text>
              <text x={LEFT - 12} y={cy + 13} textAnchor="end" className="collect-tree__coverage">
                {b.coverage}
              </text>
              <line
                x1={x(b.fromMa)}
                x2={x(b.toMa)}
                y1={cy}
                y2={cy}
                className={node ? "collect-tree__branch collect-tree__branch--path" : "collect-tree__branch"}
              />
              <circle cx={x(b.fromMa)} cy={cy} r="3.5" className="collect-tree__origin" />
              {node ? (
                <Link href={`/collect/ammonites/${node.slug}`} aria-label={`${node.name}, rank ${ammoniteNodeRank(node.slug)} buying card`}>
                  <g transform={`translate(${x(node.ma)},${cy})`} className="collect-tree__node">
                    <circle r="24" className={isOwned ? "collect-tree__ring collect-tree__ring--owned" : "collect-tree__ring"} />
                    <image
                      href={`/${node.cover}`}
                      x="-21"
                      y="-21"
                      width="42"
                      height="42"
                      preserveAspectRatio="xMidYMid slice"
                      clipPath={`url(#amm-clip-${node.slug})`}
                    />
                    <circle cx="18" cy="-18" r="10" className="collect-tree__rank-bg" />
                    <text x="18" y="-14.5" textAnchor="middle" className="collect-tree__rank">
                      {ammoniteNodeRank(node.slug)}
                    </text>
                    <title>{`${node.name} — ${node.order}, rank #${ammoniteNodeRank(node.slug)}${isOwned ? " (in your collection)" : ""}`}</title>
                    <text
                      y="39"
                      textAnchor={node.ma < 80 ? "end" : "middle"}
                      x={node.ma < 80 ? 24 : 0}
                      className="collect-tree__node-name"
                    >
                      {node.name}
                    </text>
                  </g>
                </Link>
              ) : null}
            </g>
          );
        })}
      </svg>
      <p className="collect-tree__legend">
        Branch length = approximate geological range of each ammonoid order or
        suborder branch. Coverage counts are archive species by geological
        interval (most legacy archive records carry order unverified, so we
        label the interval rather than invent per-branch counts). Photo nodes
        are the 10 collection-path taxa (number = recommendation rank); dimmed
        Paleozoic and Triassic branches are archive-rich but market-thin, so
        the buyable path starts in the Jurassic. Click a node for its buying
        card; tick it off below and the ring turns gold.
      </p>
    </div>
  );
}
