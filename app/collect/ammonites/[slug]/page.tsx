import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SITE_URL, SITE_NAME } from "../../../../lib/site";
import {
  AMMONITE_NODES,
  RANKED_AMMONITE_NODES,
  STAR_LABELS,
  STAR_WEIGHTS,
  ammoniteNodeRank,
  composite,
  type CollectNode,
} from "../../../../lib/collectAmmonites";
import SiteShell from "../../../components/SiteShell";

export const revalidate = false;
export const dynamicParams = false;

export function generateStaticParams() {
  return AMMONITE_NODES.map((n) => ({ slug: n.slug }));
}

function nodeFor(slug: string): CollectNode | undefined {
  return AMMONITE_NODES.find((n) => n.slug === slug);
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const n = nodeFor(params.slug);
  if (!n) return {};
  const rank = ammoniteNodeRank(n.slug);
  return {
    title: `${n.name} — Price, Rarity & Buying Guide | ${SITE_NAME}`,
    description: `${n.name} (${n.commonName}) is #${rank} on the ammonite collection path (${n.order}). Sampled price band, star ratings with evidence, fake-checks and the alternate taxon — from a 1,130-species archive.`,
    alternates: { canonical: `/collect/ammonites/${n.slug}` },
    openGraph: {
      type: "website",
      title: `${n.name} — Price, Rarity & Buying Guide`,
      description: `Rank #${rank} of 10 on the ammonite collection path. ${n.why}`,
      url: `${SITE_URL}/collect/ammonites/${n.slug}`,
      siteName: SITE_NAME,
      locale: "en_US",
      images: [{ url: `${SITE_URL}/${n.cover}` }],
    },
  };
}

function Stars({ value }: { value: number }) {
  return (
    <span className="collect-stars" aria-label={`${value} of 5 stars`}>
      {"★".repeat(value)}
      <span className="is-dim">{"★".repeat(5 - value)}</span>
    </span>
  );
}

export default function AmmoniteNodePage({ params }: { params: { slug: string } }) {
  const n = nodeFor(params.slug);
  if (!n) notFound();
  const rank = ammoniteNodeRank(n.slug);
  const next = RANKED_AMMONITE_NODES[rank] ?? null;

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Collector's Guide", item: `${SITE_URL}/collect` },
      { "@type": "ListItem", position: 3, name: "Ammonite collection path", item: `${SITE_URL}/collect/ammonites` },
      { "@type": "ListItem", position: 4, name: n.name, item: `${SITE_URL}/collect/ammonites/${n.slug}` },
    ],
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: n.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const dims = [
    ["representativeness", n.stars.representativeness],
    ["rarity", n.stars.rarity],
    ["priceFriendliness", n.stars.priceFriendliness],
    ["fakeCheckEase", n.stars.fakeCheckEase],
    ["displayAppeal", n.stars.displayAppeal],
  ] as const;

  return (
    <SiteShell>
    <main className="page-shell guide collect">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <nav className="tri-breadcrumb">
        <Link href="/">Home</Link>
        <span className="tri-breadcrumb__sep">/</span>
        <Link href="/collect">Collector&apos;s Guide</Link>
        <span className="tri-breadcrumb__sep">/</span>
        <Link href="/collect/ammonites">Ammonite collection path</Link>
        <span className="tri-breadcrumb__sep">/</span>
        <span>{n.name}</span>
      </nav>
      <p className="guide__kicker">
        Collection path node #{rank} of 10 · Stage {n.stage} · {n.order}
      </p>
      <h1 className="guide__title">
        <em>{n.name}</em> — price, rarity &amp; buying guide
      </h1>
      <p className="guide__answer">
        <em>{n.name}</em> ({n.commonName}, {n.ageLabel}; {n.locality}) is node
        #{rank} of 10 on the ammonite collection path, composite{" "}
        {composite(n).toFixed(1)} / 5. {n.why}
      </p>

      <figure className="collect-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="collect-hero-img"
          src={`/${n.cover}`}
          alt={`${n.name} ammonite fossil specimen`}
          width={n.coverSize[0]}
          height={n.coverSize[1]}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </figure>
      <p className="guide__source">
        Archive specimen photo. Compare any purchase against the full photo
        set on the{" "}
        <Link href={`/ammonites/${n.slug}`}>
          <em>{n.name}</em> archive page
        </Link>
        . {n.ageLabel} · {n.locality}.
      </p>

      <h2>Why this rank</h2>
      <p>{n.rankReason}</p>

      <h2>Star ratings, with evidence</h2>
      <div className="guide__table-wrap">
        <table className="guide__table">
          <thead>
            <tr>
              <th>Dimension (weight)</th>
              <th>Stars</th>
              <th>Evidence</th>
            </tr>
          </thead>
          <tbody>
            {dims.map(([key, value]) => (
              <tr key={key}>
                <td>
                  {STAR_LABELS[key]} ({STAR_WEIGHTS[key] * 100}%)
                </td>
                <td>
                  <Stars value={value} />
                </td>
                <td>{n.evidence[key]}</td>
              </tr>
            ))}
            <tr>
              <td>
                <strong>Composite</strong>
              </td>
              <td>
                <strong>{composite(n).toFixed(1)} / 5</strong>
              </td>
              <td>{n.pbdbOccurrences}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="collect-price">
        <span className="collect-price__label">Price guidance — sampled, not a valuation</span>
        <h2>What it costs</h2>
        {n.price.low != null ? (
          <p>
            <strong>
              Sampled asking band: ${n.price.low}–${n.price.high}
            </strong>
            {n.price.typical ? <> · typical {n.price.typical}</> : null}
          </p>
        ) : (
          <p>
            <strong>No honest price band.</strong>
          </p>
        )}
        <p>
          Source: {n.price.source}, sampled {n.price.sampled}. {n.price.note}
        </p>
        <p>
          Asking prices are buying guidance, not valuations; size, preparation
          and provenance move a specimen inside the band. We sell no specimens
          and link to no listings yet — where-to-buy guidance is a later phase
          of the Collector&apos;s Guide.
        </p>
      </div>

      <section className="collect-fake" aria-label="Fake-check">
        <h2>Fake-check: before you pay</h2>
        <ol>
          {n.fakeChecks.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ol>
      </section>

      <h2>Alternate for this branch</h2>
      <p>
        <Link href={`/ammonites/${n.alternate.slug}`}>
          <em>{n.alternate.name}</em>
        </Link>{" "}
        — {n.alternate.note}
      </p>

      <h2>Questions collectors ask</h2>
      <dl className="guide__faq">
        {n.faq.map((f) => (
          <div key={f.q}>
            <dt>{f.q}</dt>
            <dd>{f.a}</dd>
          </div>
        ))}
      </dl>

      {next ? (
        <p className="collect-next">
          Next node:{" "}
          <Link href={`/collect/ammonites/${next.slug}`}>
            #{rank + 1} <em>{next.name}</em> →
          </Link>
        </p>
      ) : (
        <p className="collect-next">
          This is the final node.{" "}
          <Link href="/collect/ammonites">Back to the full path →</Link>
        </p>
      )}
    </main>
    </SiteShell>
  );
}
