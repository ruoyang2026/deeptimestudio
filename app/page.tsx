import type { Metadata } from "next";
import SiteShell from "./components/SiteShell";
import ArchiveBanner from "./components/ArchiveBanner";
import FossilIdHub from "./components/FossilIdHub";
import { SITE_URL } from "../lib/site";

export const metadata: Metadata = {
  title: "Deep Time Studio | What Fossil Is This? Identify Ammonites, Trilobites & Brachiopods",
  description:
    "Found a fossil? Answer three quick questions and compare it with 2,606 species with real specimen photos — ammonites, trilobites and brachiopods, with age and where each one has been found. Free, no sign-up, no photo upload.",
  keywords: [
    "what fossil is this",
    "fossil identification",
    "identify my fossil",
    "ammonite identification",
    "trilobite identification",
    "brachiopod identification",
    "fossil id",
    "ammonite species",
    "ammonite fossil database",
    "trilobite species",
    "brachiopod species",
    "fossil archive",
    "largest fossil database",
  ],
  openGraph: {
    title: "Deep Time Studio | What Fossil Is This?",
    description:
      "The largest visual fossil database on the web — 2,606 species with real fossil photos. Identify your find in three quick steps: ammonites, trilobites and brachiopods.",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/trilobite-shop-cover.webp`,
        width: 1200,
        height: 630,
        alt: "Deep Time Studio — trilobite fossil photography",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Deep Time Studio | What Fossil Is This?",
    description:
      "The largest visual fossil database on the web — 2,606 species with real fossil photos. Identify your find in three quick steps.",
    images: [`${SITE_URL}/trilobite-shop-cover.webp`],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Deep Time Studio",
      description:
        "Free fossil identification and visual archive: 2,606 ammonite, trilobite and brachiopod species with real specimen photos, ages and find locations.",
    },
    {
      "@type": "WebPage",
      name: "Deep Time Studio — What Fossil Is This?",
      description:
        "Identify a fossil in three quick steps: where it was found, what shape it is, and a few details. Compare it with 2,606 species with real fossil photos.",
      about: [
        { "@type": "Taxon", name: "Ammonoidea" },
        { "@type": "Taxon", name: "Trilobita" },
        { "@type": "Taxon", name: "Brachiopoda" },
      ],
    },
    {
      "@type": "Organization",
      name: "Deep Time Studio",
      description: "Free fossil identification and visual archive",
    },
  ],
};

const ARCHIVE_CARDS = [
  {
    href: "/archive/ammonites",
    count: "1,094 species",
    title: "Ammonites",
    desc: "Coiled and straight shells, Devonian to Cretaceous.",
  },
  {
    href: "/archive/trilobites",
    count: "913 species",
    title: "Trilobites",
    desc: "Segmented bodies, Cambrian to Permian.",
  },
  {
    href: "/archive/brachiopods",
    count: "599 species",
    title: "Brachiopods",
    desc: "Two-valved fan-shaped shells — growing to 799 soon.",
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteShell>
        <ArchiveBanner />
        <FossilIdHub />
        <section className="archive-cards" aria-label="Browse the fossil archive">
          {ARCHIVE_CARDS.map((c) => (
            <a key={c.href} className="archive-card" href={c.href}>
              <span className="archive-card__count">{c.count}</span>
              <span className="archive-card__title">{c.title}</span>
              <span className="archive-card__desc">{c.desc}</span>
            </a>
          ))}
        </section>
      </SiteShell>
    </>
  );
}
