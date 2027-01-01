import type { Metadata } from "next";
import SiteShell from "./components/SiteShell";
import ArchiveBanner from "./components/ArchiveBanner";
import SeoGuideStrip from "./components/SeoGuideStrip";
import HomeShelf from "./components/HomeShelf";
import { SITE_URL } from "../lib/site";

export const revalidate = false;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "Best Tools for Shopping Fossils — Prices, Picks & Live Listings | Deep Time Studio",
  description:
    "The fossil shopping toolkit: what to buy, what to pay, and where it's listed right now — ranked picks, typical prices and live eBay listings across 4,110 taxa with photos.",
  keywords: [
    "fossils for sale",
    "buy fossils online",
    "trilobite for sale",
    "ammonite for sale",
    "megalodon tooth for sale",
    "best fossils to buy",
    "fossil prices",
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
    title: "Best Tools for Shopping Fossils — Prices, Picks & Live Listings | Deep Time Studio",
    description:
      "What to buy, what to pay, and where it's listed right now — ranked fossil picks, typical prices and live listings across 4,110 taxa with photos.",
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
      "What fossil is this? Free ID vs 3,898 species, 4,110 taxa with real photos, no sign-up. What to buy first? A ranked collection path on the evolution tree.",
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
        "The fossil shopping toolkit: what to buy, what to pay, and where it's listed right now — ranked picks, typical prices and live listings across 4,110 taxa (ammonites, trilobites, brachiopods, fossil shark teeth and dinosaurs) with real specimen photos.",
    },
    {
      "@type": "WebPage",
      name: "Best Tools for Shopping Fossils — Prices, Picks & Live Listings | Deep Time Studio",
      description:
        "What to buy, what to pay, and where it's listed right now — ranked fossil picks, typical prices and live listings across 4,110 taxa with photos.",
      about: [
        { "@type": "Taxon", name: "Ammonoidea" },
        { "@type": "Taxon", name: "Trilobita" },
        { "@type": "Taxon", name: "Brachiopoda" },
      ],
    },
    {
      "@type": "Organization",
      name: "Deep Time Studio",
      description: "Fossil shopping tools and visual archive",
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
        <HomeShelf />
        <ArchiveBanner />
        <SeoGuideStrip />
      </SiteShell>
    </>
  );
}
