import Link from "next/link";
import type { Metadata } from "next";
import { SITE_URL, SITE_NAME } from "../../../lib/site";
import {
  COLLECT_NODES,
  RANKED_NODES,
  STAR_LABELS,
  STAR_WEIGHTS,
  composite,
  nodeRank,
} from "../../../lib/collectTrilobites";
import TrilobiteTree from "../../components/TrilobiteTree";
import CollectChecklist from "../../components/CollectChecklist";
import SiteShell from "../../components/SiteShell";

export const metadata: Metadata = {
  title: `Trilobite Collection Path: What to Buy First, Ranked | ${SITE_NAME}`,
  description:
    "Buy 10 trilobites, assemble the whole class: one star species per order on an interactive evolutionary tree, ranked by transparent star ratings with sampled price bands and fake-checks, built on 983 photo-documented species.",
  alternates: { canonical: "/collect/trilobites" },
  openGraph: {
    type: "website",
    title: "The Trilobite Collection Path",
    description:
      "10 ranked species, one per order, on the trilobite evolutionary tree — price bands, rarity, fake-checks.",
    url: `${SITE_URL}/collect/trilobites`,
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
    title: "$100 starter prescription",
    slugs: ["elrathia-kingii", "agnostus-pisiformis", "olenellus-gilberti"],
    note: "Three Cambrian nodes, all low fake-risk. Buy in this order and train your eye before spending more.",
  },
  {
    title: "$500 core prescription",
    slugs: [
      "elrathia-kingii",
      "agnostus-pisiformis",
      "olenellus-gilberti",
      "eldredgeops-rana",
      "aulacopleura-koninckii",
    ],
    note: "Five orders covered, all low-to-moderate fake-risk. The Moroccan Dicranurus and complete Kootenia are deliberately left to the full path — their sampled bands alone break a $500 budget.",
  },
  {
    title: "Full-path prescription (all 10 nodes)",
    slugs: RANKED_NODES.map((n) => n.slug),
    note: "All ten nodes. Isotelus, Terataspis and the harpetid are bought last, as fragments or relatives if complete pieces exceed budget — the path stays honest about that.",
  },
];

export default function TrilobiteCollectPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Trilobite collection path — 10 ranked species, one per order",
    itemListElement: RANKED_NODES.map((n, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: n.name,
      url: `${SITE_URL}/collect/trilobites/${n.slug}`,
    })),
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What trilobite should a beginner buy first?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Elrathia kingii from Utah: abundant, inexpensive, almost never faked, and the classic Cambrian trilobite body plan. It ranks #1 on our collection path.",
        },
      },
      {
        "@type": "Question",
        name: "How many trilobites do you need to represent the whole class?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ten well-chosen species — one star species per major order — assemble the trilobite evolutionary tree from Cambrian Redlichiida to the last Permian proetids.",
        },
      },
      {
        "@type": "Question",
        name: "Are Moroccan trilobites fake?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most are real fossils with undisclosed restoration. Price the restoration honestly: ask for UV photos, inspect horns and spines, and get the restoration percentage in writing.",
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
        <span>Trilobites</span>
      </nav>
      <p className="guide__kicker">Collection path · Trilobites</p>
      <h1 className="guide__title">The trilobite collection path: buy 10, assemble the class</h1>
      <p className="guide__answer">
        Ten purchases can assemble the entire trilobite class: one star species
        per order, from Early Cambrian Olenellus to the last proetids, ranked
        by a transparent star model and plotted on the evolutionary tree
        below. The tree&apos;s skeleton is the authoritative Adrain/PBDB order
        framework; its flesh is our archive of 983 photo-documented trilobite
        species — coverage per order is labelled on every branch.
      </p>

      <TrilobiteTree />

      <h2>The 10 nodes, ranked</h2>
      <p>
        Composite = representativeness {STAR_WEIGHTS.representativeness * 100}%,
        price-friendliness {STAR_WEIGHTS.priceFriendliness * 100}%, fake-check
        ease {STAR_WEIGHTS.fakeCheckEase * 100}%, rarity{" "}
        {STAR_WEIGHTS.rarity * 100}%, display appeal{" "}
        {STAR_WEIGHTS.displayAppeal * 100}%. Click a species for its full
        buying card.
      </p>
      <div className="guide__table-wrap">
        <table className="guide__table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Species (order)</th>
              <th>Composite</th>
              {Object.values(STAR_LABELS).map((l) => (
                <th key={l}>{l}</th>
              ))}
              <th>Price band (USD)</th>
            </tr>
          </thead>
          <tbody>
            {RANKED_NODES.map((n) => (
              <tr key={n.slug}>
                <td>#{nodeRank(n.slug)}</td>
                <td>
                  <Link href={`/collect/trilobites/${n.slug}`}>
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
        {RANKED_NODES.map((n) => (
          <li key={n.slug} className="collect-card">
            <Link href={`/collect/trilobites/${n.slug}`} className="collect-card__imgwrap" style={{ display: "block" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/${n.cover}`} alt={`${n.name} trilobite fossil`} loading="lazy" width={n.coverSize[0]} height={n.coverSize[1]} />
            </Link>
            <div className="collect-card__body">
              <span className="collect-card__rank">
                #{nodeRank(n.slug)} · Stage {n.stage} · {composite(n).toFixed(1)} / 5
              </span>
              <h3 className="collect-card__name">
                <Link href={`/collect/trilobites/${n.slug}`}>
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
            .map((s) => COLLECT_NODES.find((n) => n.slug === s)!)
            .filter(Boolean);
          const low = nodes.reduce((sum, n) => sum + (n.price.low ?? 0), 0);
          const high = nodes.reduce((sum, n) => sum + (n.price.high ?? 0), 0);
          return (
            <div key={b.title} className="collect-budget__box">
              <h3>{b.title}</h3>
              <ol>
                {nodes.map((n) => (
                  <li key={n.slug}>
                    <Link href={`/collect/trilobites/${n.slug}`}>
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
                    <strong>Sampled total: ${low}–${high}</strong>
                    {nodes.some((n) => n.price.low == null)
                      ? " (excludes Terataspis grandis, which has no honest price band)"
                      : ""}
                  </p>
                ) : null}
                <p>
                  {nodes.length} species · {new Set(nodes.map((n) => n.order)).size}{" "}
                  orders ·{" "}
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

      <CollectChecklist />

      <h2>Questions collectors ask</h2>
      <dl className="guide__faq">
        <dt>What trilobite should a beginner buy first?</dt>
        <dd>
          <em>Elrathia kingii</em> from Utah — abundant, inexpensive, almost
          never faked, and the classic Cambrian body plan. It is rank #1 on
          this path for exactly those reasons.
        </dd>
        <dt>How many trilobites represent the whole class?</dt>
        <dd>
          Ten, if each is the star species of its order. That is the design of
          this path: the clearest route from Cambrian dawn to Permian
          extinction with no redundant purchases.
        </dd>
        <dt>Are Moroccan trilobites fake?</dt>
        <dd>
          Mostly real fossils with undisclosed restoration. Our path places the Moroccan node in Stage 2, after honest US material has trained your eye, and its card lists the UV and horn checks that price
          restoration honestly.
        </dd>
      </dl>

      <section className="species-cta" aria-label="Identify your fossil">
        <h2 className="species-cta__title">Found a trilobite already?</h2>
        <p className="species-cta__copy">
          Identify it against 983 photo-documented trilobite species, then see
          where it sits on the collection path.
        </p>
        <Link href="/identify" className="species-cta__btn">
          Identify your fossil →
        </Link>
      </section>

      <p className="guide__source">
        Prices sampled 2026-12-15 from public listings; source type and sample
        size on each card. Ranges are buying guidance, not valuations.
        Rarity evidence cites PBDB occurrence records. We sell no specimens.
      </p>
    </main>
    </SiteShell>
  );
}