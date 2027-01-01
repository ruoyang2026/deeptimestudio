import type { Metadata } from "next";
import Link from "next/link";
import { TOP_PICK, ebaySearchUrl } from "../../lib/toolsDemo";
import { SITE_URL, SITE_NAME } from "../../lib/site";
import { PriceBand } from "../components/PickCard";
import JsonLd from "../components/JsonLd";
import { breadcrumbSchema, itemListSchema } from "../../lib/schema";

export const revalidate = false;

export const metadata: Metadata = {
  title: `Fossils for Sale — Best Tools for Shopping Fossils | ${SITE_NAME}`,
  description:
    "The fossil shopping toolkit: what to buy, what to pay, and where it's listed right now — across 4,110 taxa with photos. Ranked picks, sampled typical prices and live eBay listings.",
  alternates: { canonical: "/tools" },
  openGraph: {
    type: "website",
    title: "Best Tools for Shopping Fossils",
    description:
      "What to buy, what to pay, and where it's listed right now — ranked fossil picks with honest typical prices.",
    url: `${SITE_URL}/tools`,
    siteName: SITE_NAME,
    locale: "en_US",
  },
};

export default function ToolsHome() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Shopping tools", path: "/tools" }])} />
      <JsonLd data={itemListSchema("Best tools for shopping fossils", "/tools", [{ name: "Best Picker", path: "/tools/best-picker" }, { name: "Price Checker", path: "/tools/price-checker" }, { name: "Rarity Radar", path: "/tools/rarity-radar" }])} />
      <section className="td-hero">
        <p className="td-hero__kicker">Fossils for sale, without the guesswork</p>
        <h1>Best Tools for Shopping Fossils</h1>
        <p className="td-hero__sub">
          The fossil shopping toolkit: what to buy, what to pay, and where
          it&apos;s listed right now — across 4,110 taxa with photos.
        </p>
      </section>

      <section className="td-tools" aria-label="Shopping tools">
        <Link href="/tools/best-picker" className="td-tool">
          <span className="td-tool__icon" aria-hidden="true">🎯</span>
          <h2>Best Picker</h2>
          <p>
            The best trilobites, ammonites, shark teeth and dinosaur teeth to buy, ranked:
            Most Popular by live listing volume, Hottest, biggest,
            most dramatic — with honest typical prices and live listings.
          </p>
        </Link>
        <Link href="/tools/price-checker" className="td-tool">
          <span className="td-tool__icon" aria-hidden="true">💲</span>
          <h2>Price Checker</h2>
          <p>
            Am I overpaying? Sampled typical prices for the fossils people
            actually buy, with price-trend tracking now running.
          </p>
        </Link>
        <Link href="/tools/rarity-radar" className="td-tool">
          <span className="td-tool__icon" aria-hidden="true">📡</span>
          <h2>Rarity Radar</h2>
          <p>
            Rare species, newly listed. We track the fossils that almost
            never appear — so you hear about it when one does.
          </p>
        </Link>
      </section>

      <section className="td-star" aria-label="Top pick">
        <div className="td-star__img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={TOP_PICK.cover.startsWith("http") ? TOP_PICK.cover : `/${TOP_PICK.cover}`}
            alt={`${TOP_PICK.name} fossil specimen`}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="td-star__body">
          <span className="td-star__badge">★ Top pick — start here</span>
          <h2>
            <em>{TOP_PICK.name}</em>
          </h2>
          <p className="td-star__hook">{TOP_PICK.hook}</p>
          <PriceBand pick={TOP_PICK} />
          <a
            className="td-ebay-btn"
            href={ebaySearchUrl(TOP_PICK.ebayQuery)}
            target="_blank"
            rel="sponsored nofollow noopener"
          >
            See on eBay →
          </a>
        </div>
      </section>
    </>
  );
}
