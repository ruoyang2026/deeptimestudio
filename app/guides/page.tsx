import Link from "next/link";
import SiteShell from "../components/SiteShell";
import type { Metadata } from "next";
import { GUIDES } from "../../lib/guides";
import { SITE_URL, SITE_NAME } from "../../lib/site";
import JsonLd from "../components/JsonLd";
import { breadcrumbSchema, itemListSchema } from "../../lib/schema";

export const revalidate = false;

export const metadata: Metadata = {
  title: `Fossil Identification Guides | ${SITE_NAME}`,
  description:
    "Plain-language guides to identifying fossils: fossil or rock, brachiopod vs clam, ammonite vs nautilus, fossil age, real vs fake trilobites and fossil value — with specimen photos from 4,110 archived taxa.",
  alternates: { canonical: "/guides" },
  openGraph: {
    type: "website",
    title: "Fossil Identification Guides",
    description:
      "Answer-first fossil guides with real specimen photos: identification, comparisons, age, authenticity and value.",
    url: `${SITE_URL}/guides`,
    siteName: SITE_NAME,
    locale: "en_US",
  },
};

export default function GuidesIndexPage() {
  return (
    <SiteShell>
    <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }])} />
    <JsonLd data={itemListSchema("Fossil identification guides", "/guides", GUIDES.map((g) => ({ name: g.title, path: `/guides/${g.slug}` })))} />
    <main className="page-shell guide">
      <nav className="tri-breadcrumb">
        <Link href="/">Home</Link>
        <span className="tri-breadcrumb__sep">/</span>
        <span>Guides</span>
      </nav>
      <p className="guide__kicker">Fossil identification guides</p>
      <h1 className="guide__title">Fossil questions, answered with specimens</h1>
      <p className="guide__answer">
        Short, answer-first guides to the questions fossil finders actually
        ask — backed by specimen photos from our archive of 4,110 taxa — ammonites,
        trilobites, brachiopods and fossil shark teeth. Start with a guide, then compare
        your find in the free identification tool.
      </p>
      <ul className="guides-index">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}`}>{g.title}</Link>
            <p>{g.description}</p>
          </li>
        ))}
      </ul>
      <section aria-label="Collector's Guide">
        <h2>Collector&apos;s Guide — collection paths</h2>
        <p>
          Building a collection order by order along the evolution tree,
          with star ratings and sampled price bands:
        </p>
        <ul className="guides-index">
          <li>
            <Link href="/collect">Collector&apos;s Guide: what fossil to buy first</Link>
            <p>The full guide — what to buy, how to buy, where to buy.</p>
          </li>
          <li>
            <Link href="/collect/trilobites">Trilobite collection path</Link>
            <p>Ten ranked nodes across nine trilobite orders.</p>
          </li>
          <li>
            <Link href="/collect/ammonites">Ammonite collection path</Link>
            <p>Ranked ammonite nodes from starter to showpiece.</p>
          </li>
        </ul>
      </section>
      <section className="species-cta" aria-label="Identify your fossil">
        <h2 className="species-cta__title">Identify your fossil free</h2>
        <p className="species-cta__copy">
          Answer three quick questions and compare your find with 3,898
          species with real specimen photos — ammonites, trilobites and
          brachiopods (shark tooth identification coming soon). No sign-up,
          no photo upload, no limit.
        </p>
        <Link
          href="/identify"
          className="species-cta__btn"
          data-umami-event="guide_to_identify"
          data-umami-event-guide="index"
        >
          Identify your fossil →
        </Link>
      </section>
    </main>
    </SiteShell>
  );
}
