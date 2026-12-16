import type { Metadata } from "next";
import SiteShell from "./components/SiteShell";
import ArchiveBanner from "./components/ArchiveBanner";
import CollectBanner from "./components/CollectBanner";
import FossilIdHub from "./components/FossilIdHub";
import { SITE_URL } from "../lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "Fossil Identification & Collection Path | Deep Time Studio",
  description:
    "What fossil is this? Free ID vs 3,312 species, 3,392 taxa with real photos, no sign-up. What to buy first? A ranked collection path on the evolution tree.",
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
    "fossil collection path",
    "what fossil should I buy first",
    "best first trilobite to buy",
    "fossil collector's guide",
    "fossil evolution tree",
  ],
  openGraph: {
    title: "Fossil Identification & Collection Path | Deep Time Studio",
    description:
      "What fossil is this? Free ID against 3,312 species in the largest visual fossil database — 3,392 taxa with real photos, no sign-up. We don't sell fossils: follow a ranked collection path on the evolution tree.",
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
    title: "Fossil Identification & Collection Path | Deep Time Studio",
    description:
      "What fossil is this? Free ID vs 3,312 species, 3,392 taxa with real photos, no sign-up. What to buy first? A ranked collection path on the evolution tree.",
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
        "Free fossil identification against 3,312 species in the largest visual fossil database: 3,392 taxa (ammonites, trilobites, brachiopods and fossil shark teeth) with real specimen photos, plus a ranked fossil collection path on the evolution tree. We don't sell fossils.",
    },
    {
      "@type": "WebPage",
      name: "Fossil Identification & Collection Path | Deep Time Studio",
      description:
        "What fossil is this? Identify it free against 3,312 species (3,392 taxa with real fossil photos), no sign-up. What fossil should you buy first? Follow a ranked collection path on the evolution tree.",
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
        <FossilIdHub />
      </SiteShell>
    </>
  );
}
