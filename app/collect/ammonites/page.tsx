import Link from "next/link";
import type { Metadata } from "next";
import { SITE_URL, SITE_NAME } from "../../../lib/site";
import {
  AMMONITE_NODES,
  RANKED_AMMONITE_NODES,
  STAR_LABELS,
  STAR_WEIGHTS,
  ammoniteNodeRank,
  composite,
} from "../../../lib/collectAmmonites";
import AmmoniteTree, { AMMONITE_OWNED_KEY } from "../../components/AmmoniteTree";
import CollectChecklist from "../../components/CollectChecklist";
import SiteShell from "../../components/SiteShell";

export const revalidate = false;

export const metadata: Metadata = {
  title: `Ammonite Collection Path: What to Buy First, Ranked | ${SITE_NAME}`,
  description:
    "Buy 10 ammonites, assemble the whole subclass: one star taxon per branch on an interactive evolutionary tree, ranked by transparent star ratings with sampled price bands and fake-checks, built on 1,130 archived ammonite species.",
  alternates: { canonical: "/collect/ammonites" },
  openGraph: {
    type: "website",
    title: "The Ammonite Collection Path",
    description:
      "10 ranked taxa, one per branch, on the ammonite evolutionary tree — price bands, rarity, fake-checks.",
    url: `${SITE_URL}/collect/ammonites`,
    siteName: SITE_NAME,
    locale: "en_US",
  },
};

function Stars({ value }: { value: number }) {
  return (
    <span className="collect-stars" aria-label={`${value} of 5 stars`}>
      {"★".repeat(value)}
      <span className="is-dim">{"★".repeat(5 - value)}</span>
    </span>
  );
}

const BUDGETS = [
  {
    title: "Starter 3 prescription (typical ~$126)",
    slugs: ["promicroceras-planicosta", "dactylioceras-athleticum", "perisphinctes-sp"],
    note: "Three low fake-risk nodes: Lyme Regis pyrite, a Whitby snakestone and a small Madagascar Perisphinctes. At sampled low-end prices the trio starts at $33, so a sub-$100 start is possible; typical pieces run ~$126. Buy in this order and train your eye on labels before spending more.",
  },
  {
    title: "$500 core prescription",
    slugs: [
      "promicroceras-planicosta",
      "dactylioceras-athleticum",
      "tragophylloceras-sp",
      "perisphinctes-sp",
      "baculites-compressus",
      "mammites-nodosoides",
    ],
    note: "Six branches covered, Jurassic to Cretaceous, including your first Moroccan purchase. Russian pyrite and the heteromorph finale wait for the full path.",
  },
  {
    title: "Full-path prescription (all 10 nodes)",
    slugs: RANKED_AMMONITE_NODES.map((n) => n.slug),
    note: "All ten nodes, Devonian-rooted tree to Maastrichtian finale. The corkscrew and the last-days scaphite are bought last, when composite and repair checks are second nature.",
  },
];

export default function AmmoniteCollectPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Ammonite collection path — 10 ranked taxa, one per branch",
    itemListElement: RANKED_AMMONITE_NODES.map((n, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: n.name,
      url: `${SITE_URL}/collect/ammonites/${n.slug}`,
    })),
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What ammonite should a beginner buy first?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A Whitby Dactylioceras: abundant, inexpensive, almost never faked, and the classic ribbed ammonite shape. It ranks #1 on our collection path.",
        },
      },
      {
        "@type": "Question",
        name: "How many ammonites do you need to represent the whole subclass?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ten well-chosen taxa — covering Phylloceratina, Lytoceratina, Ammonitina and the heteromorph Ancyloceratina — assemble the ammonite evolutionary tree from Jurassic coils to Maastrichtian scaphites.",
        },
      },
      {
        "@type": "Question",
        name: "Are Madagascar polished ammonites fake?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The fossils are genuine Jurassic ammonites. What needs checking is repair disclosure, split-pair matching and label accuracy — age and species labels are the known weak points.",
        },
      },
    ],
  };

  return (
    <SiteShell>
    <main className="page-shell guide collect">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <nav className="tri-breadcrumb">
        <Link href="/">Home</Link>
        <span className="tri-breadcrumb__sep">/</span>
        <Link href="/collect">Collector&apos;s Guide</Link>
        <span className="tri-breadcrumb__sep">/</span>
        <span>Ammonites</span>
      </nav>
      <p className="guide__kicker">Collection path · Ammonites</p>
      <h1 className="guide__title">The ammonite collection path: buy 10, assemble the subclass</h1>
      <p className="guide__answer">
        Ten purchases can assemble the ammonite subclass: one star taxon per
        branch, from Jurassic Lyme Regis pyrite to the last Maastrichtian
        scaphites, ranked by a transparent star model and plotted on the
        evolutionary tree below. The tree&apos;s skeleton is the ammonoid
        order/suborder framework; its flesh is our archive of 1,130 ammonite
        species — deep in Devonian-to-Triassic material, now supplemented with
        the Jurassic and Cretaceous taxa collectors actually buy.
      </p>

      <AmmoniteTree />

      <h2>The 10 nodes, ranked</h2>
      <p>
        Composite = representativeness {STAR_WEIGHTS.representativeness * 100}%,
        price-friendliness {STAR_WEIGHTS.priceFriendliness * 100}%, fake-check
        ease {STAR_WEIGHTS.fakeCheckEase * 100}%, rarity{" "}
        {STAR_WEIGHTS.rarity * 100}%, display appeal{" "}
        {STAR_WEIGHTS.displayAppeal * 100}%. Click a taxon for its full buying
        card.
      </p>
      <div className="guide__table-wrap">
        <table className="guide__table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Taxon (branch)</th>
              <th>Composite</th>
              {Object.values(STAR_LABELS).map((l) => (
                <th key={l}>{l}</th>
              ))}
              <th>Price band (USD)</th>
            </tr>
          </thead>
          <tbody>
            {RANKED_AMMONITE_NODES.map((n) => (
              <tr key={n.slug}>
                <td>#{ammoniteNodeRank(n.slug)}</td>
                <td>
                  <Link href={`/collect/ammonites/${n.slug}`}>
                    <em>{n.name}</em>
                  </Link>
                  <br />
                  {n.order}
                </td>
                <td>
                  <strong>{composite(n).toFixed(1)}</strong> / 5
                </td>
                <td><Stars value={n.stars.representativeness} /></td>
                <td><Stars value={n.stars.rarity} /></td>
                <td><Stars value={n.stars.priceFriendliness} /></td>
                <td><Stars value={n.stars.fakeCheckEase} /></td>
                <td><Stars value={n.stars.displayAppeal} /></td>
                <td>
                  {n.price.low != null ? `$${n.price.low}–$${n.price.high}` : (
                    <span className="collect-noprice">No honest price band — see card</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="collect-cards">
        {RANKED_AMMONITE_NODES.map((n) => (
          <li key={n.slug} className="collect-card">
            <Link href={`/collect/ammonites/${n.slug}`} className="collect-card__imgwrap" style={{ display: "block" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/${n.cover}`} alt={`${n.name} ammonite fossil`} loading="lazy" width={n.coverSize[0]} height={n.coverSize[1]} />
            </Link>
            <div className="collect-card__body">
              <span className="collect-card__rank">
                #{ammoniteNodeRank(n.slug)} · Stage {n.stage} · {composite(n).toFixed(1)} / 5
              </span>
              <h3 className="collect-card__name">
                <Link href={`/collect/ammonites/${n.slug}`}>
                  <em>{n.name}</em>
                </Link>
              </h3>
              <p className="collect-card__meta">
                {n.order} · {n.ageLabel}
              </p>
              <p className="collect-card__why">{n.why}</p>
            </div>
          </li>
        ))}
      </ul>

      <h2>Budget prescriptions — follow the recipe</h2>
      <div className="collect-budget">
        {BUDGETS.map((b) => {
          const nodes = b.slugs
            .map((s) => AMMONITE_NODES.find((n) => n.slug === s)!)
            .filter(Boolean);
          const low = nodes.reduce((sum, n) => sum + (n.price.low ?? 0), 0);
          const high = nodes.reduce((sum, n) => sum + (n.price.high ?? 0), 0);
          const typical = nodes.reduce(
            (sum, n) => sum + (parseInt((n.price.typical || "0").replace(/[^0-9]/g, ""), 10) || 0),
            0,
          );
          return (
            <div key={b.title} className="collect-budget__box">
              <h3>{b.title}</h3>
              <ol>
                {nodes.map((n) => (
                  <li key={n.slug}>
                    <Link href={`/collect/ammonites/${n.slug}`}>
                      <em>{n.name}</em>
                    </Link>{" "}
                    ({n.order})
                    {n.price.low != null ? ` — $${n.price.low}–$${n.price.high}` : ""}
                  </li>
                ))}
              </ol>
              <p>{b.note}</p>
              <div className="collect-budget__footer">
                {low > 0 ? (
                  <p>
                    <strong>Typical total: ~${typical}</strong> (sampled range ${low}–${high})
                  </p>
                ) : null}
                <p>
                  {nodes.length} taxa · {new Set(nodes.map((n) => n.order)).size}{" "}
                  branches ·{" "}
                  {(() => {
                    const stages = [...new Set(nodes.map((n) => n.stage))].sort();
                    return stages.length === 1
                      ? `Stage ${stages[0]} of the path`
                      : `Stages ${stages[0]}–${stages[stages.length - 1]} of the path`;
                  })()}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <CollectChecklist
        nodes={AMMONITE_NODES}
        ranked={RANKED_AMMONITE_NODES}
        ownedKey={AMMONITE_OWNED_KEY}
        basePath="/collect/ammonites"
        completeTitle="Ammonite Master"
        stageTitles={{
          1: "Stage 1 — Starter (train your eye)",
          2: "Stage 2 — Core (complete the main branches)",
          3: "Stage 3 — Advanced (heteromorphs and the finale)",
        }}
      />

      <h2>Questions collectors ask</h2>
      <dl className="guide__faq">
        <dt>What ammonite should a beginner buy first?</dt>
        <dd>
          A Whitby <em>Dactylioceras</em> — abundant, inexpensive, almost never
          faked, and the classic ribbed ammonite shape. It is rank #1 on this
          path for exactly those reasons.
        </dd>
        <dt>How many ammonites represent the whole subclass?</dt>
        <dd>
          Ten, if each is the star taxon of its branch: the three suborders
          Phylloceratina, Lytoceratina and Ammonitina, plus the heteromorph
          Ancyloceratina finale. The Paleozoic and Triassic branches are
          archive-rich but market-thin, so the buyable path starts in the
          Jurassic and the tree shows those branches dimmed.
        </dd>
        <dt>Are Madagascar polished ammonites fake?</dt>
        <dd>
          The fossils are genuine. The risks are undisclosed repair,
          mismatched split halves and wrong age or species labels — our path
          places the Madagascar node in Stage 2, after honest UK material has
          trained your eye.
        </dd>
      </dl>

      <section className="species-cta" aria-label="Identify your fossil">
        <h2 className="species-cta__title">Found an ammonite already?</h2>
        <p className="species-cta__copy">
          Identify it against 1,130 archived ammonite species, then see where
          it sits on the collection path.
        </p>
        <Link href="/identify" className="species-cta__btn">
          Identify your fossil →
        </Link>
      </section>

      <p className="guide__source">
        Prices sampled 2026-12-15/16 from public dealer listings (asking
        prices; GBP/EUR converted at ~£1=$1.27, €1=$1.08); source type and
        sample size on each card. Ranges are buying guidance, not valuations.
        Rarity evidence cites PBDB occurrence records. We sell no specimens.
      </p>
    </main>
    </SiteShell>
  );
}
