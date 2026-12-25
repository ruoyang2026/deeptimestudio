// Pick card — name, origin · age, listed volume, price band, rank, eBay button.
// No audit metadata, no seller check: list recommendations only.
import { ebaySearchUrl, type Pick } from "../../lib/toolsDemo";

export function OriginAge({ pick }: { pick: Pick }) {
  const parts = [pick.origin, pick.age].filter(Boolean);
  if (parts.length === 0) return null;
  return <p className="td-card__origin">{parts.join(" · ")}</p>;
}

export function PriceBand({ pick }: { pick: Pick }) {
  if (pick.typical === null) {
    return (
      <div className="td-price">
        <div className="td-price__row">
          <span className="td-price__typical">Check live prices</span>
        </div>
      </div>
    );
  }
  if (pick.low === null || pick.high === null) {
    // Median sampled, band not sampled yet: show typical only, never invent a range.
    return (
      <div className="td-price">
        <div className="td-price__row">
          <span className="td-price__typical">Typical {pick.typical}</span>
        </div>
      </div>
    );
  }
  // Log scale $4–$2,000 so cheap and showpiece bands both read clearly.
  const pct = (v: number) =>
    Math.min(100, Math.max(0, ((Math.log10(v) - 0.6) / 2.7) * 100));
  const left = pct(Math.max(pick.low, 4));
  const width = Math.max(pct(pick.high) - left, 4);
  return (
    <div className="td-price">
      <div className="td-price__row">
        <span className="td-price__typical">
          Typical {pick.typical} · from ${pick.low}
        </span>
        <span className="td-price__range">
          ${pick.low}–${pick.high.toLocaleString()}
        </span>
      </div>
      <div className="td-price__bar" aria-hidden="true">
        <span style={{ left: `${left}%`, width: `${width}%` }} />
      </div>
    </div>
  );
}

export default function PickCard({
  pick,
  rank,
  dealLabel,
  ebaySort,
}: {
  pick: Pick;
  rank?: number;
  dealLabel?: string; // e.g. "from $6 vs typical ~$30" (Discount shelf)
  ebaySort?: "price-asc"; // discount cards: cheapest listings first
}) {
  return (
    <article className="td-card">
      <div className="td-card__img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={pick.cover.startsWith("http") ? pick.cover : `/${pick.cover}`} alt={`${pick.name} fossil specimen`} loading="lazy" />
        {rank !== undefined ? (
          <span className="td-card__rank">#{rank}</span>
        ) : null}
        {pick.beauty ? (
          <span className="td-card__beauty">{pick.beauty}</span>
        ) : null}
      </div>
      <div className="td-card__body">
        <h3 className="td-card__name">
          <em>{pick.name}</em>
        </h3>
        <OriginAge pick={pick} />
        <p className="td-card__hook">{pick.hook}</p>
        {pick.listed !== null && pick.listed > 0 ? (
          <p className="td-card__listed">
            {(pick.listedLabel ?? pick.listed.toLocaleString())} listed on eBay now
          </p>
        ) : null}
        {dealLabel ? <p className="td-card__deal">{dealLabel}</p> : null}
        <PriceBand pick={pick} />
        {pick.listed === 0 ? (
          <p className="td-card__listed">No listings right now</p>
        ) : (
        <a
          className="td-ebay-btn"
          href={ebaySearchUrl(pick.ebayQuery, ebaySort)}
          target="_blank"
          rel="sponsored nofollow noopener"
        >
          See on eBay →
        </a>
        )}
      </div>
    </article>
  );
}
