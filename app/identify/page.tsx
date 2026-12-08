import type { Metadata } from "next";
import SiteShell from "../components/SiteShell";
import FossilIdHub from "../components/FossilIdHub";
import { SITE_URL } from "../../lib/site";

export const metadata: Metadata = {
  title: "What Fossil Is This? Identify Your Fossil | Deep Time Studio",
  description:
    "Found a fossil? Answer three quick questions and compare it with 2,606 species with real specimen photos — ammonites, trilobites and brachiopods, with age and where each one has been found. Free, no sign-up, no photo upload.",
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
      "Identify your fossil in three quick steps against 2,606 species with real fossil photos — ammonites, trilobites and brachiopods.",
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
      "Identify your fossil in three quick steps against 2,606 species with real fossil photos.",
    images: [`${SITE_URL}/trilobite-shop-cover.webp`],
  },
};

export default function IdentifyPage() {
  return (
    <SiteShell>
      <FossilIdHub />
    </SiteShell>
  );
}
