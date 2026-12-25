// DEMO ONLY: pick card with beauty label, price band bar, seller-reputation
// placeholder line and eBay affiliate button.
import { ebaySearchUrl, type Pick } from "../../lib/toolsDemo";

export function PriceBand({ pick }: { pick: Pick }) {
  // Log scale $4–$2,000 so cheap and showpiece bands both read clearly.
  const pct = (v: number) =>
    Math.min(100, Math.max(0, ((Math.log10(v) - 0.6) / 2.7) * 100));
  const left = pct(Math.max(pick.low, 4));
  const width = Math.max(pct(pick.high) - left, 4);
  return (
    <div className="td-price">
      <div className="td-price__row">
        <span className="td-price__typical">Typical {pick.typical}</span>
        <span className="td-price__range">
          ${pick.low}–${pick.high.toLocaleString()}
        </span>
      </div>
      <div className="td-price__bar" aria-hidden="true">
        <span style={{ left: `${left}%`, width: `${width}%` }} />
      </div>
      <p className="td-price__note">{pick.priceNote}</p>
    </div>
  );
}

export default function PickCard({ pick }: { pick: Pick }) {
  return (
    <article className="td-card">
      <div className="td-card__img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/${pick.cover}`} alt={`${pick.name} fossil specimen`} loading="lazy" />
        <span className="td-card__beauty">{pick.beauty}</span>
      </div>
      <div className="td-card__body">
        <h3 className="td-card__name">
          <em>{pick.name}</em>
        </h3>
        <p className="td-card__hook">{pick.hook}</p>
        <PriceBand pick={pick} />
        <p className="td-card__seller">
          Seller check: reputation &amp; complaints shown here (demo
          placeholder — no live seller data yet)
        </p>
        <a
          className="td-ebay-btn"
          href={ebaySearchUrl(pick.ebayQuery)}
          target="_blank"
          rel="sponsored nofollow noopener"
        >
          See live listings on eBay →
        </a>
      </div>
    </article>
  );
}
