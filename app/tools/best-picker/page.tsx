import type { Metadata } from "next";
import BestPicker from "../../components/BestPicker";
import SeoGuideStrip from "../../components/SeoGuideStrip";
import { SITE_URL, SITE_NAME } from "../../../lib/site";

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
      <BestPicker />
      <SeoGuideStrip />
    </>
  );
}
