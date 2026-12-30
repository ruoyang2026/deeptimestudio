import SiteShell from "../../components/SiteShell";
import JsonLd from "../../components/JsonLd";
import { breadcrumbSchema } from "../../../lib/schema";
import DiscoveryArchive from "../../components/DiscoveryArchive";
import { ArchiveGuideLinks } from "../../components/SpeciesCta";
import SpeciesIndex from "../../components/SpeciesIndex";
import { trilobites } from "../../../lib/trilobites";

export const metadata = {
  alternates: { canonical: "/archive/trilobites" },
  title: "Trilobites of the World | 1,169 Fossil Species Database & Paleo Visual Archive",
  description:
    "Explore 1,169 trilobite species from the Cambrian to Permian periods. High-resolution fossil photographs, classification, and geological data for research, paleo art, and design inspiration.",
  openGraph: {
    type: "website",
    title: "Trilobites of the World | 1,169 Fossil Species Database & Paleo Visual Archive",
    description:
      "Explore 1,169 trilobite species from the Cambrian to Permian periods. High-resolution fossil photographs, classification, and geological data for research, paleo art, and design inspiration.",
    images: [{ url: "/trilobite-shop-cover.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trilobites of the World | Deep Time Studio",
    description:
      "Explore 1,169 trilobite species with fossil photographs, geological ages and scientific classification.",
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

export default function TrilobiteArchivePage({ searchParams }: PageProps) {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Trilobites archive", path: "/archive/trilobites" }])} />
      <DiscoveryArchive
        q={searchParams?.q}
        order={searchParams?.order}
        age={searchParams?.age}
        page={searchParams?.page}
      />
      <SpeciesIndex title="Trilobite species index" basePath="/species" items={trilobites.map(t=>({slug:t.slug,name:t.scientific_name}))} />
      <ArchiveGuideLinks group="trilobite" />
    </SiteShell>
  );
}