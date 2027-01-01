import type { Metadata } from "next";
import SiteShell from "../components/SiteShell";
import FossilIdHub from "../components/FossilIdHub";
import { SITE_URL } from "../../lib/site";

export const revalidate = false;

export const metadata: Metadata = {
  alternates: { canonical: "/identify" },
  title: "What Fossil Is This? Identify Your Fossil | Deep Time Studio",
  description:
    "What fossil is this? Answer three quick questions and compare your find with 3,898 species with real specimen photos — ammonites, trilobites and brachiopods. Free, no sign-up, no limit.",
  keywords: [
    "what fossil is this",
    "fossil identification",
    "identify my fossil",
    "ammonite identification",
    "trilobite identification",
    "brachiopod identification",
    "fossil id",
  ],
  openGraph: {
    title: "What Fossil Is This? | Deep Time Studio",
    description:
      "Identify your fossil in three quick steps against 3,898 species with real fossil photos — ammonites, trilobites and brachiopods.",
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
    title: "What Fossil Is This? | Deep Time Studio",
    description:
      "Identify your fossil in three quick steps against 3,898 species with real fossil photos.",
    images: [`${SITE_URL}/trilobite-shop-cover.webp`],
  },
};

export default function IdentifyPage() {
  return (
    <SiteShell>
      <section
        aria-label="About this identification guide"
        style={{ maxWidth: 1060, margin: "0 auto", padding: "16px 0 4px" }}
      >
        <p
          style={{
            margin: "0 0 12px",
            maxWidth: 640,
            fontSize: "1.02rem",
            lineHeight: 1.65,
            color: "var(--text-secondary)",
          }}
        >
          Found a fossil and want to know what it is? Answer three quick
          questions — its shape, a few visible details, and where you found
          it — and we will narrow it to a few likely matches from 3,898
          species with real specimen photos: ammonites, trilobites and
          brachiopods. Free, no sign-up, no photo upload, no limit.
        </p>
        <p
          style={{
            margin: "0 0 12px",
            maxWidth: 640,
            fontSize: "1.02rem",
            lineHeight: 1.65,
            color: "var(--text-secondary)",
          }}
        >
          Start with the shape: a coiled shell is usually an ammonite, a
          segmented body a trilobite, and a two-valved fan-shaped shell a
          brachiopod. Shark teeth are not covered yet — shark tooth
          identification is coming soon, and the archive already holds 80
          fossil shark tooth taxa to browse. The three groups below cover
          the most common marine invertebrate fossils.
        </p>
        <p
          style={{
            margin: 0,
            fontSize: "1.02rem",
            lineHeight: 1.65,
            color: "var(--text-secondary)",
          }}
        >
          Browse the archives:{" "}
          <a
            href="/archive/ammonites"
            style={{ color: "#4ecdc4", fontWeight: 700 }}
          >
            Ammonites — 1,130 species
          </a>
          {" · "}
          <a
            href="/archive/trilobites"
            style={{ color: "#4ecdc4", fontWeight: 700 }}
          >
            Trilobites — 1,169 species
          </a>
          {" · "}
          <a
            href="/archive/brachiopods"
            style={{ color: "#4ecdc4", fontWeight: 700 }}
          >
            Brachiopods — 1,599 species
          </a>
        </p>
      </section>
      <FossilIdHub />
    </SiteShell>
  );
}
