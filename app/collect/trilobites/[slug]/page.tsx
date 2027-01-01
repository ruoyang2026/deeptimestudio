import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL, SITE_NAME } from "../../../../lib/site";
import SiteShell from "../../../components/SiteShell";
import {
  COLLECT_NODES,
  RANKED_NODES,
  STAR_LABELS,
  STAR_WEIGHTS,
  composite,
  nodeRank,
  type StarSet,
} from "../../../../lib/collectTrilobites";

export const revalidate = false;
export const dynamicParams = false;

export function generateStaticParams() {
  return COLLECT_NODES.map((n) => ({ slug: n.slug }));
}

function getNode(slug: string) {
  return COLLECT_NODES.find((n) => n.slug === slug);
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const n = getNode(params.slug);
  if (!n) return {};
  const price =
    n.price.low != null ? `$${n.price.low}–$${n.price.high}` : "price guidance";
  return {
    title: `${n.name} — Price, Rarity & Buying Guide | ${SITE_NAME}`,
    description: `${n.name} (${n.order}) ranks #${nodeRank(n.slug)} on the trilobite collection path. Sampled price band ${price}, star ratings with evidence, fake-checks and archive photos.`,
    alternates: { canonical: `/collect/trilobites/${n.slug}` },
    openGraph: {
      type: "article",
      title: `${n.name} — Price, Rarity & Buying Guide`,
      description: n.why,
      url: `${SITE_URL}/collect/trilobites/${n.slug}`,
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

export default function CollectCardPage({
  params,
}: {
  params: { slug: string };
}) {
  const n = getNode(params.slug);
  if (!n) notFound();
  const rank = nodeRank(n.slug);
  const next = RANKED_NODES[rank] ?? null; // rank is 1-based; next node or null
  const dims = Object.keys(STAR_LABELS) as (keyof StarSet)[];

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Collector's Guide", item: `${SITE_URL}/collect` },
      { "@type": "ListItem", position: 3, name: "Trilobite Collection Path", item: `${SITE_URL}/collect/trilobites` },
      { "@type": "ListItem", position: 4, name: n.name, item: `${SITE_URL}/collect/trilobites/${n.slug}` },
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
        <Link href="/collect/trilobites">Trilobite Path</Link>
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
        {n.why} It ranks #{rank} of 10 on the trilobite collection path
        (composite {composite(n).toFixed(1)} / 5). {n.rankReason}
      </p>

      <figure className="collect-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="collect-hero-img"
          src={`/${n.cover}`}
          alt={`${n.name} trilobite fossil specimen`}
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
        <Link href={`/species/${n.slug}`}>
          <em>{n.name}</em> archive page
        </Link>
        . {n.ageLabel} · {n.locality}.
      </p>

      <div className="collect-price">
        <span className="collect-price__label">Price guidance — sampled, not a valuation</span>
        {n.price.low != null ? (
          <>
            <strong>
              Sampled price band: ${n.price.low}–${n.price.high}
            </strong>{" "}
            (typical {n.price.typical}). Source: {n.price.source}, sampled{" "}
            {n.price.sampled}. {n.price.note} Asking prices run above clearing
            prices; this is buying guidance, not a valuation.
          </>
        ) : (
          <>
            <strong>No honest price band exists.</strong> {n.price.typical} —{" "}
            {n.price.source}, sampled {n.price.sampled}. {n.price.note}
          </>
        )}
      </div>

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
            {dims.map((d) => (
              <tr key={d}>
                <td>
                  {STAR_LABELS[d]} ({STAR_WEIGHTS[d] * 100}%)
                </td>
                <td>
                  <Stars value={n.stars[d]} />
                </td>
                <td>{n.evidence[d]}</td>
              </tr>
            ))}
            <tr>
              <td>
                <strong>Composite</strong>
              </td>
              <td>
                <strong>{composite(n).toFixed(1)} / 5</strong>
              </td>
              <td>Rank #{rank} of 10 on the trilobite collection path.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>{n.pbdbOccurrences} Occurrence data: Paleobiology Database (CC BY 4.0).</p>

      <section className="collect-fake" aria-label="Fake-check">
      <h2>Fake-check: three things to verify</h2>
      <ol>
        {n.fakeChecks.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ol>
      <p>
        General background:{" "}
        <Link href="/guides/real-vs-fake-trilobite">
          real vs fake trilobites guide
        </Link>
        .
      </p>
      </section>

      <h2>Alternate for this order</h2>
      <p>
        <Link href={`/species/${n.alternate.slug}`}>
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

      <nav className="collect-next" aria-label="Collection path">
        <Link href="/collect/trilobites">
          ← Back to the trilobite collection path
        </Link>
        {next ? (
          <Link href={`/collect/trilobites/${next.slug}`}>
            Next node #{rank + 1}: <em>{next.name}</em> →
          </Link>
        ) : (
          <Link href="/collect/trilobites">
            Path complete — review the full tree and checklist →
          </Link>
        )}
      </nav>
      <p className="guide__source">
        We sell no specimens and take no commission on this page. Prices
        sampled {n.price.sampled}; markets move — re-check before buying.
      </p>
    </main>
    </SiteShell>
  );
}