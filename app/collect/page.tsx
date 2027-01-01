import Link from "next/link";
import type { Metadata } from "next";
import { SITE_URL, SITE_NAME } from "../../lib/site";
import { RANKED_NODES, composite } from "../../lib/collectTrilobites";
import SiteShell from "../components/SiteShell";

export const revalidate = false;

export const metadata: Metadata = {
  title: `Collector's Guide: What Fossil to Buy First | ${SITE_NAME}`,
  description:
    "A neutral collector's guide built on our 4,110-taxon photo archive: collection paths that assemble a whole fossil class order by order, with star ratings, sampled price bands and fake-checks. Start with the trilobite and ammonite paths.",
  alternates: { canonical: "/collect" },
  openGraph: {
    type: "website",
    title: "Collector's Guide — What to Buy, How to Buy",
    description:
      "Collection paths, transparent star ratings, sampled price bands and fake-checks, built on 1,169 photo-documented trilobite species.",
    url: `${SITE_URL}/collect`,
    siteName: SITE_NAME,
    locale: "en_US",
  },
};


const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What fossil should I buy first?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Start with Elrathia kingii — a complete Cambrian trilobite from Utah, typically ~$20 asking, almost never faked — then follow the evolution tree. A trilobite starter set of Elrathia, Itagnostus and Gerastos typically totals ~$70 and covers three orders.",
      },
    },
    {
      "@type": "Question",
      name: "How much should a beginner spend on a first fossil?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Honest starter material is cheap: complete trilobites and split ammonites start at $10-40 asking. Sampled asking-price bands with source and date are shown on every node card in the Collector's Guide.",
      },
    },
    {
      "@type": "Question",
      name: "Do you sell fossils?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Deep Time Studio sells no specimens, so its collection-path rankings, price bands and fake-checks are neutral.",
      },
    },
  ],
};

export default function CollectIndexPage() {
  const top = RANKED_NODES[0];
  return (
    <SiteShell>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
    />
    <main className="page-shell guide collect">
      <nav className="tri-breadcrumb">
        <Link href="/">Home</Link>
        <span className="tri-breadcrumb__sep">/</span>
        <span>Collector&apos;s Guide</span>
      </nav>
      <p className="guide__kicker">Collector&apos;s Guide</p>
      <h1 className="guide__title">What fossil should you buy first?</h1>
      <p className="guide__answer">
        Start with a collection path: one star species per order, ranked by a
        transparent five-dimension star model — representativeness, rarity,
        price-friendliness, fake-check ease and display appeal — so ten
        purchases assemble the whole class on its evolutionary tree. We sell
        no specimens, so every rating here is neutral, and every price is a
        sampled range with its source and date, never a point valuation.
      </p>

      <h2>The three questions</h2>
      <ul>
        <li>
          <strong>What to buy</strong> — collection paths per class, nodes
          scored and ranked. Live now: trilobites and ammonites.
        </li>
        <li>
          <strong>How to buy</strong> — fake-checks and condition checks on
          every node card (Moroccan restoration, composites, dye).
        </li>
        <li>
          <strong>Where to buy</strong> — coming later; for now we teach you
          what to look for, not where to spend.
        </li>
      </ul>

      <h2>Collection paths</h2>
      <ul className="guides-index">
        <li>
          <Link href="/collect/trilobites">
            The Trilobite Collection Path — 10 buyable species, 9 orders
          </Link>
          <p>
            From Cambrian Olenellus to the last proetids: an interactive
            evolutionary tree over our 1,169 photo-documented trilobite species,
            rebuilt in v2 (2026-12-16) around taxa collectors can actually
            buy, with ranked buying cards and budget prescriptions. Current #1
            recommendation: <em>{top.name}</em> ({composite(top).toFixed(1)} /
            5).
          </p>
        </li>
        <li>
          <Link href="/collect/ammonites">
            The Ammonite Collection Path — 10 taxa, one per branch
          </Link>
          <p>
            From Lyme Regis pyrite to the last Maastrichtian scaphites: an
            interactive evolutionary tree over our 1,130 archived ammonite
            species, with ranked buying cards, fake-checks for the Moroccan,
            Madagascar and Russian markets, and budget prescriptions.
          </p>
        </li>
        <li>
          <span>Shark tooth collection path — in preparation</span>
          <p>
            Built on our 80-taxon shark tooth archive, following tooth-shape
            evolution and the Otodus sequence.
          </p>
        </li>
      </ul>

      <h2>How the star model works</h2>
      <p>
        Each node is scored 1–5 on five dimensions, each score carrying its
        evidence: representativeness (position on the tree), rarity (PBDB
        occurrence records and market supply), price-friendliness (sampled
        price band), fake-check ease (known forgery and restoration patterns)
        and display appeal. The composite weights representativeness 30%,
        price-friendliness 20%, fake-check ease 20%, rarity 15% and display
        appeal 15%. Scores are our editorial judgement; the evidence under
        them is real and dated.
      </p>

      <h2>Collector questions</h2>
      <dl className="guide__faq">
        <dt>What fossil should I buy first?</dt>
        <dd>
          Start with <em>Elrathia kingii</em> — a complete Cambrian trilobite
          from Utah, typically ~$20 asking, almost never faked — then follow
          the evolution tree: our trilobite starter 3 (Elrathia, Itagnostus,
          Gerastos) typically totals ~$70 and covers three orders. The full
          ranked path is on the{" "}
          <Link href="/collect/trilobites">trilobite collection path</Link>;
          ammonite beginners start on the{" "}
          <Link href="/collect/ammonites">ammonite collection path</Link>.
        </dd>
        <dt>How much should a beginner spend on a first fossil?</dt>
        <dd>
          Honest starter material is cheap: complete trilobites and split
          ammonites start at $10–40 asking. Every node card here shows a
          sampled asking-price band with its source and date, so you can tell
          a fair price from an inflated one before you pay.
        </dd>
        <dt>Do you sell fossils?</dt>
        <dd>
          No. We sell no specimens, so the rankings, price bands and
          fake-checks in this guide are neutral — no inventory to push.
        </dd>
      </dl>
      <p className="guide__source">
        Method note: prices are sampled ranges from public sold and asking
        listings, labelled by source type with sample size and date on each
        card. They are buying guidance, not valuations or certificates.
        Taxonomy follows the Adrain order framework and PBDB hierarchy;
        coverage counts are our archive&apos;s photo-documented species.
      </p>
    </main>
    </SiteShell>
  );
}