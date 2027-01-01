import Link from "next/link";
import { TOP_PICK, ebaySearchUrl } from "../../lib/toolsDemo";
import { OriginAge, PriceBand } from "../components/PickCard";

export const revalidate = false;

// DEMO ONLY: proposed homepage entry (2026-12-25 redesign).
export default function ToolsDemoHome() {
  return (
    <>
      <section className="td-hero">
        <p className="td-hero__kicker">Fossils for sale, without the guesswork</p>
        <h1>Best Tools for Shopping Fossils</h1>
        <p className="td-hero__sub">
          Pick the right fossil, pay the right price, buy it where it&apos;s
          listed now. Three tools built on a 4,110-species photo database —
          we don&apos;t sell fossils, we help you buy them well.
        </p>
      </section>

      <section className="td-tools" aria-label="Shopping tools">
        <Link href="/tools-demo/picker" className="td-tool">
          <span className="td-tool__icon" aria-hidden="true">🎯</span>
          <h2>Best Picker</h2>
          <p>
            The best trilobites, ammonites, shark teeth and dinosaur teeth to buy, ranked:
            Most Popular by live listing volume, Hottest, biggest,
            most dramatic — with honest price bands and live listings.
          </p>
        </Link>
        <div className="td-tool" aria-disabled="true">
          <span className="td-tool__icon" aria-hidden="true">💲</span>
          <h2>Price Checker</h2>
          <p>
            Am I overpaying? Price trend, buy-now-or-wait verdict, and the
            best-value listing right now.
          </p>
          <span className="td-tool__soon">Coming — price data sampling</span>
        </div>
        <div className="td-tool" aria-disabled="true">
          <span className="td-tool__icon" aria-hidden="true">📡</span>
          <h2>Rarity Radar</h2>
          <p>
            Rare species, newly listed. Alerts with timestamps when a fossil
            that almost never appears hits the market.
          </p>
          <span className="td-tool__soon">Coming — listing monitoring</span>
        </div>
      </section>

      <section className="td-star" aria-label="Top pick">
        <div className="td-star__img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/${TOP_PICK.cover}`}
            alt={`${TOP_PICK.name} fossil specimen`}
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
