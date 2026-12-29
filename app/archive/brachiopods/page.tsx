import Link from "next/link";
import JsonLd from "../../components/JsonLd";
import { breadcrumbSchema } from "../../../lib/schema";
import SiteShell from "../../components/SiteShell";
import BrachiopodsArchive from "../../components/BrachiopodsArchive";
import { ArchiveGuideLinks } from "../../components/SpeciesCta";
import SpeciesIndex from "../../components/SpeciesIndex";
import { brachiopods } from "../../../lib/brachiopods";

const TOTAL = brachiopods.length;

export const metadata = {
  alternates: { canonical: "/archive/brachiopods" },
  title: `Brachiopod Fossil Identification Guide — ${TOTAL.toLocaleString("en-US")} Species Visual Database with Photos & Ages | Deep Time Studio`,
  description:
    `Identify brachiopod fossils with the largest visual database of its kind: ${TOTAL.toLocaleString("en-US")} species with specimen photos, geological ages and distributions. Compare examples and check fossils for sale.`,
  openGraph: {
    type: "website",
    title: `Brachiopod Fossil Identification Guide — ${TOTAL.toLocaleString("en-US")} Species Visual Database`,
    description:
      `Browse ${TOTAL} brachiopod fossil species with specimen photos, ages and distributions, and check live listings.`,
    images: [{ url: "/trilobite-shop-cover.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Brachiopod Fossils — ${TOTAL} Species with Photos | Deep Time Studio`,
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
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Brachiopods archive", path: "/archive/brachiopods" }])} />
      <section className="archive-guides" aria-label="About brachiopod fossils">
        <h1 className="archive-guides__title">Brachiopod Fossil Identification Guide</h1>
        <p className="archive-guides__copy">
          Brachiopods were the dominant shellfish of Paleozoic seas, and their
          two-valved shells are among the commonest fossils people find. This
          archive is the largest visual database of its kind, documenting {TOTAL.toLocaleString("en-US")} species with specimen photographs,
          geological ages and distributions. Not sure yours is a brachiopod?{" "}
          <Link href="/guides/brachiopod-vs-clam">
            Brachiopod vs clam: the 90° symmetry test
          </Link>{" "}
          separates them from clam shells, and{" "}
          <Link href="/guides/ammonite-trilobite-brachiopod">
            ammonite vs trilobite vs brachiopod
          </Link>{" "}
          covers the three groups side by side. Looking at brachiopod fossils
          for sale? Each species page links to live listings so you can
          compare the specimen in hand with reference photos before you buy.
        </p>
      </section>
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
