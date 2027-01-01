import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "../components/SiteShell";

export const revalidate = false;

export const metadata: Metadata = {
  title: "About Deep Time Studio — Visual Fossil Database & Identification",
  description:
    "About Deep Time Studio: a free visual fossil database of 4,110 taxa with specimen photos, a fossil identification hub, and shopping tools for fossil collectors.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="updates-page">
        <header className="updates-page__head">
          <h1 className="updates-page__title">About Deep Time Studio</h1>
          <p className="updates-page__sub">
            A free visual fossil database, identification hub, and collector&apos;s toolkit.
          </p>
        </header>

        <div className="upd-entry">
          <div className="upd-entry__body">
            <h2>What this site is</h2>
            <p className="upd-entry__detail">
              Deep Time Studio is an independent educational project that makes fossil
              identification visual and free. The archive currently covers 4,110 taxa across five
              groups — ammonites, trilobites, brachiopods, fossil shark teeth, and dinosaurs —
              each with real specimen photographs, geological age, classification, and find
              locations where known. There is no paywall and no account required: anyone who has
              found, bought, or inherited a fossil can browse the archive and compare it against
              their specimen.
            </p>

            <h2>Fossil identification</h2>
            <p className="upd-entry__detail">
              Our <Link href="/identify">identification hub</Link> walks you through a short series
              of questions about shape, symmetry, and surface features, then narrows your fossil
              down to a shortlist of likely candidates with photos you can compare side by side. We
              are honest about the limits: the tool narrows possibilities, it does not claim a
              certain species-level identification from a description alone.
            </p>

            <h2>Tools for collectors</h2>
            <p className="upd-entry__detail">
              Many visitors arrive already planning to buy a fossil. Our{" "}
              <Link href="/tools">shopping tools</Link> — Best Picker, Price Checker, and Rarity
              Radar — track live marketplace listings so collectors can see typical prices, how
              many specimens are currently listed, and which usually-unavailable species have just
              appeared. We do not sell fossils ourselves and we never judge whether a specific
              specimen is authentic; that decision always stays with the buyer and seller.
            </p>

            <h2>Data sources and image credits</h2>
            <p className="upd-entry__detail">
              Taxonomic and distribution data are drawn from the{" "}
              <a
                href="https://paleobiodb.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Paleobiology Database (PBDB)
              </a>
              , used under its CC BY 4.0 licence. Specimen and restoration images come from
              Wikimedia Commons and other openly licensed sources (public domain, CC0, CC BY, and
              CC BY-SA); every image page carries its author, licence, and source link, and our{" "}
              <Link href="/image-licensing">image licensing page</Link> explains the scheme in
              full. A small number of dinosaur cover images are AI-generated transcriptions of
              openly licensed reference restorations and are labelled as such. Where a fact could
              not be verified from a reliable source, we mark it &quot;Not verified&quot; rather
              than guessing.
            </p>

            <h2>Who runs it</h2>
            <p className="upd-entry__detail">
              Deep Time Studio is built and maintained by an independent fossil enthusiast. The
              site is supported by advertising and affiliate links, which keep the archive free to
              use. Questions, corrections, and photo contributions are welcome via our{" "}
              <Link href="/contact">contact page</Link>.
            </p>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
