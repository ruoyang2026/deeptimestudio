import SiteShell from "../../components/SiteShell";
import JsonLd from "../../components/JsonLd";
import { breadcrumbSchema } from "../../../lib/schema";
import SharkTeethArchive from "../../components/SharkTeethArchive";
import { ArchiveGuideLinks } from "../../components/SpeciesCta";
import SpeciesIndex from "../../components/SpeciesIndex";
import { sharkTeeth } from "../../../lib/sharkTeeth";
import { SHARK_TOTAL, SHARK_PHOTOS } from "../../../lib/sharkTeeth";

export const metadata = {
  alternates: { canonical: "/archive/shark-teeth" },
  title: `Fossil Shark Teeth Identification | ${SHARK_TOTAL} Taxa, ${SHARK_PHOTOS} Specimen Photos`,
  description: `Identify fossil shark teeth: ${SHARK_TOTAL} commonly collected taxa from megalodon to mako, documented with ${SHARK_PHOTOS} specimen photographs, geological ages, synonyms and PBDB occurrence data.`,
  openGraph: {
    type: "website",
    title: `Fossil Shark Teeth Identification | ${SHARK_TOTAL} Taxa Visual Database`,
    description: `Explore ${SHARK_TOTAL} fossil shark tooth taxa with ${SHARK_PHOTOS} specimen photographs and geological ages.`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Fossil Shark Teeth | Deep Time Studio",
    description: `Explore ${SHARK_TOTAL} fossil shark tooth taxa with ${SHARK_PHOTOS} specimen photographs and geological ages.`,
  },
};

type PageProps = { searchParams?: { q?: string; tier?: string; page?: string } };

export default function SharkTeethArchivePage({ searchParams }: PageProps) {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Shark Teeth archive", path: "/archive/shark-teeth" }])} />
      <SharkTeethArchive q={searchParams?.q} tier={searchParams?.tier} page={searchParams?.page} />
      <SpeciesIndex title="Shark tooth taxa index" basePath="/shark-teeth" items={sharkTeeth.map(t=>({slug:t.slug,name:t.scientific_name}))} />
      <ArchiveGuideLinks group="shark" />
    </SiteShell>
  );
}
