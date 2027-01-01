import type { Metadata } from "next";
import BestPicker from "../../components/BestPicker";
import SeoGuideStrip from "../../components/SeoGuideStrip";
import { SITE_URL, SITE_NAME } from "../../../lib/site";
import JsonLd from "../../components/JsonLd";
import { breadcrumbSchema, itemListSchema } from "../../../lib/schema";
import { CATEGORIES } from "../../../lib/toolsDemo";

export const revalidate = false;

export const metadata: Metadata = {
  title: `Best Picker — The Best Fossils to Buy, Ranked | ${SITE_NAME}`,
  description:
    "The best trilobites, ammonites, shark teeth and dinosaur teeth to buy, ranked by live eBay listing volume — Most Popular, Hottest, biggest, most dramatic, most complete, best colour, finest detail — with sampled typical prices and one-click live listings.",
  alternates: { canonical: "/tools/best-picker" },
  openGraph: {
    type: "website",
    title: "Best Picker — The Best Fossils to Buy, Ranked",
    description:
      "Follow the crowd, or follow your eyes: ranked fossil picks with honest typical prices and live listings.",
    url: `${SITE_URL}/tools/best-picker`,
    siteName: SITE_NAME,
    locale: "en_US",
  },
};

export default function BestPickerPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Shopping tools", path: "/tools" }, { name: "Best Picker", path: "/tools/best-picker" }])} />
      <JsonLd data={itemListSchema("Best fossils to buy — ranked lists", "/tools/best-picker", CATEGORIES.flatMap((c) => c.dimensions.map((d) => ({ name: `${d.label} ${c.label}`, path: `/tools/best-picker/${c.id}/${d.id}` }))))} />
      <BestPicker />
      <SeoGuideStrip />
    </>
  );
}
