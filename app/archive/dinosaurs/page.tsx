import SiteShell from "../../components/SiteShell";
import JsonLd from "../../components/JsonLd";
import { breadcrumbSchema } from "../../../lib/schema";
import DinosaursArchive from "../../components/DinosaursArchive";
import { ArchiveGuideLinks } from "../../components/SpeciesCta";
import SpeciesIndex from "../../components/SpeciesIndex";
import { dinosaurs, DINO_TOTAL, DINO_PHOTOS } from "../../../lib/dinosaurs";

export const metadata = {
  alternates: { canonical: "/archive/dinosaurs" },
  title: `Dinosaurs & Mesozoic Marine Reptiles | ${DINO_TOTAL} Taxa, Restorations & Fossil Teeth for Sale`,
  description: `Explore ${DINO_TOTAL} famous dinosaurs and Mesozoic marine reptiles — Tyrannosaurus, Spinosaurus, Triceratops, mosasaurs and pliosaurs — with ${DINO_PHOTOS} restorations and fossil tooth photos, geological ages and live eBay tooth listings.`,
  openGraph: {
    type: "website",
    title: `Dinosaurs & Mesozoic Marine Reptiles | ${DINO_TOTAL} Taxa Visual Database`,
    description: `Explore ${DINO_TOTAL} dinosaur and Mesozoic marine reptile taxa with restorations, fossil tooth photographs and geological ages.`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Dinosaurs | Deep Time Studio",
    description: `Explore ${DINO_TOTAL} dinosaur and Mesozoic marine reptile taxa with restorations and fossil tooth photographs.`,
  },
};

type PageProps = { searchParams?: { q?: string; group?: string; page?: string } };

export default function DinosaursArchivePage({ searchParams }: PageProps) {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Dinosaurs archive", path: "/archive/dinosaurs" }])} />
      <DinosaursArchive q={searchParams?.q} group={searchParams?.group} page={searchParams?.page} />
      <SpeciesIndex title="Dinosaur taxa index" basePath="/dinosaurs" items={dinosaurs.map((t) => ({ slug: t.slug, name: t.name }))} />
      <ArchiveGuideLinks group="dinosaur" />
    </SiteShell>
  );
}
