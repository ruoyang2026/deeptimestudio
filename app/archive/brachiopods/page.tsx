import SiteShell from "../../components/SiteShell";
import BrachiopodsArchive from "../../components/BrachiopodsArchive";
import { ArchiveGuideLinks } from "../../components/SpeciesCta";
import SpeciesIndex from "../../components/SpeciesIndex";
import { brachiopods } from "../../../lib/brachiopods";

const TOTAL = brachiopods.length;

export const metadata = {
  alternates: { canonical: "/archive/brachiopods" },
  title: `Brachiopods of the World | ${TOTAL} Species Database & Paleo Visual Archive`,
  description:
    `Explore ${TOTAL} brachiopod species from the Cambrian to the Triassic. Fossil photographs, classification, geological ages and distribution data for research, paleo art, and design inspiration.`,
  openGraph: {
    type: "website",
    title: `Brachiopods of the World | ${TOTAL} Species Database & Paleo Visual Archive`,
    description:
      `Explore ${TOTAL} brachiopod species with fossil photographs, geological ages and scientific classification.`,
    images: [{ url: "/trilobite-shop-cover.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brachiopods of the World | Deep Time Studio",
    description:
      `Explore ${TOTAL} brachiopod species with fossil photographs, geological ages and scientific classification.`,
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

export default function BrachiopodArchivePage({ searchParams }: PageProps) {
  return (
    <SiteShell>
      <BrachiopodsArchive
        q={searchParams?.q}
        order={searchParams?.order}
        age={searchParams?.age}
        page={searchParams?.page}
      />
      <SpeciesIndex title="Brachiopod species index" basePath="/brachiopods" items={brachiopods.map(t=>({slug:t.slug,name:t.scientific_name}))} />
      <ArchiveGuideLinks group="brachiopod" />
    </SiteShell>
  );
}
