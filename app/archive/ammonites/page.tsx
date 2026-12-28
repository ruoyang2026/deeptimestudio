import SiteShell from "../../components/SiteShell";
import JsonLd from "../../components/JsonLd";
import { breadcrumbSchema } from "../../../lib/schema";
import AmmonitesArchive from "../../components/AmmonitesArchive";
import { ArchiveGuideLinks } from "../../components/SpeciesCta";
import SpeciesIndex from "../../components/SpeciesIndex";
import { ammonites } from "../../../lib/ammonites";

const TOTAL = ammonites.length;

export const metadata = {
  alternates: { canonical: "/archive/ammonites" },
  title: `Ammonites of the World | ${TOTAL} Species Database & Paleo Visual Archive`,
  description:
    `Explore ${TOTAL} ammonite species from the Ordovician to the Cretaceous. Fossil photographs, classification, geological ages and distribution data for research, paleo art, and design inspiration.`,
  openGraph: {
    type: "website",
    title: `Ammonites of the World | ${TOTAL} Species Database & Paleo Visual Archive`,
    description:
      `Explore ${TOTAL} ammonite species with fossil photographs, geological ages and scientific classification.`,
    images: [{ url: "/trilobite-shop-cover.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ammonites of the World | Deep Time Studio",
    description:
      `Explore ${TOTAL} ammonite species with fossil photographs, geological ages and scientific classification.`,
    images: ["/trilobite-shop-cover.webp"],
  },
};

type PageProps = {
  searchParams?: {
    q?: string;
    order?: string;
    age?: string;
    page?: string;
  };
};

export default function AmmoniteArchivePage({ searchParams }: PageProps) {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Ammonites archive", path: "/archive/ammonites" }])} />
      <AmmonitesArchive
        q={searchParams?.q}
        order={searchParams?.order}
        age={searchParams?.age}
        page={searchParams?.page}
      />
      <SpeciesIndex title="Ammonite species index" basePath="/ammonites" items={ammonites.map(t=>({slug:t.slug,name:t.scientific_name}))} />
      <ArchiveGuideLinks group="ammonite" />
    </SiteShell>
  );
}
