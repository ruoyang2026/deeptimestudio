import Link from "next/link";
import type { Metadata } from "next";
import { SITE_URL, SITE_NAME } from "../../lib/site";
import { RANKED_NODES, composite } from "../../lib/collectTrilobites";
import SiteShell from "../components/SiteShell";

export const metadata: Metadata = {
  title: `Collector's Guide: What Fossil to Buy First | ${SITE_NAME}`,
  description:
    "A neutral collector's guide built on our 3,392-taxon photo archive: collection paths that assemble a whole fossil class order by order, with star ratings, sampled price bands and fake-checks. Start with the trilobite and ammonite paths.",
  alternates: { canonical: "/collect" },
  openGraph: {
    type: "website",
    title: "Collector's Guide — What to Buy, How to Buy",
    description:
      "Collection paths, transparent star ratings, sampled price bands and fake-checks, built on 983 photo-documented trilobite species.",
    url: `${SITE_URL}/collect`,
    siteName: SITE_NAME,
    locale: "en_US",
  },
};

export default function CollectIndexPage() {
  const top = RANKED_NODES[0];
  return (
    <SiteShell>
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
            evolutionary tree over our 983 photo-documented trilobite species,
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