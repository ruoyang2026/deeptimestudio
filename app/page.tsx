import type { Metadata } from "next";
import SiteShell from "./components/SiteShell";
import ArchiveBanner from "./components/ArchiveBanner";
import CollectBanner from "./components/CollectBanner";
import FossilIdHub from "./components/FossilIdHub";
import { SITE_URL } from "../lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "Free Fossil Identification | Largest Visual Fossil Database",
  description:
    "Identify your fossil free and compare it with 3,392 taxa with real photos in the largest visual fossil database on the web. No sign-up, no limit.",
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
      "The largest visual fossil database on the web — 3,392 taxa with real fossil photos. Identify your find in three quick steps: ammonites, trilobites, brachiopods and fossil shark teeth.",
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
      "The largest visual fossil database on the web — 3,392 taxa with real fossil photos. Identify your find in three quick steps.",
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
        "Free fossil identification and visual archive: 3,392 taxa (ammonites, trilobites, brachiopods and fossil shark teeth) with real specimen photos, ages and find locations.",
    },
    {
      "@type": "WebPage",
      name: "Deep Time Studio — What Fossil Is This?",
      description:
        "Identify a fossil in three quick steps: where it was found, what shape it is, and a few details. Compare it with 3,392 taxa with real fossil photos.",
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

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteShell>
        <ArchiveBanner />
        <CollectBanner />
        <section
          aria-label="What fossil is this?"
          style={{ maxWidth: 1060, margin: "0 auto", padding: "16px 0 4px" }}
        >
          <p
            style={{
              margin: "0 0 8px",
              maxWidth: 640,
              fontSize: "1.02rem",
              lineHeight: 1.65,
              color: "var(--text-secondary)",
            }}
          >
            What fossil is this? Answer three quick questions and compare your
            find with 3,392 taxa with real specimen photos — ammonites,
            trilobites, brachiopods and fossil shark teeth. Free online fossil identification, no
            sign-up, no photo upload, no limit.
          </p>
          <p style={{ margin: 0 }}>
            <a
              href="/identify"
              style={{ color: "#4ecdc4", fontWeight: 700 }}
            >
              Identify your fossil &rarr;
            </a>
          </p>
        </section>
        <FossilIdHub />
      </SiteShell>
    </>
  );
}
