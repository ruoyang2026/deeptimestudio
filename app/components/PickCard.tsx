// Pick card — name, origin · age, listed volume, typical/from price, rank, eBay button.
// No audit metadata, no seller check: list recommendations only.
import Link from "next/link";
import { ebaySearchUrl, pickDetailHref, type Pick } from "../../lib/toolsDemo";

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
  // Only typical + sampled entry price. No low–high range: the high end is
  // usually a showpiece outlier (e.g. megalodon $8–$749) and misleads.
  return (
    <div className="td-price">
      <div className="td-price__row">
        <span className="td-price__typical">
          Typical {pick.typical}
          {pick.low !== null ? ` · from $${pick.low}` : ""}
        </span>
      </div>
    </div>
  );
}

export default function PickCard({
  pick,
  rank,
  dealLabel,
  ebaySort,
  listing,
}: {
  pick: Pick;
  rank?: number;
  dealLabel?: string; // e.g. "from $6 vs typical ~$30" (Discount shelf)
  ebaySort?: "price-asc"; // discount cards: cheapest listings first
  listing?: { title: string; price: number; url: string } | null; // specific sampled listing (Discount)
}) {
  const detailHref = pickDetailHref(pick.slug);
  const coverImg = (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img src={pick.cover.startsWith("http") ? pick.cover : `/${pick.cover}`} alt={`${pick.name} fossil specimen`} loading="lazy" decoding="async" />
  );
  return (
    <article className="td-card">
      <div className="td-card__img">
        {detailHref ? (
          <Link
            href={detailHref}
            aria-label={`${pick.name} — photos, price and fossils for sale`}
            data-umami-event="pick_to_species"
            data-umami-event-species={pick.slug}
          >
            {coverImg}
          </Link>
        ) : (
          coverImg
        )}
        {rank !== undefined ? (
          <span className="td-card__rank">#{rank}</span>
        ) : null}
        {pick.beauty ? (
          <span className="td-card__beauty">{pick.beauty}</span>
        ) : null}
      </div>
      <div className="td-card__body">
        <h3 className="td-card__name">
          {detailHref ? (
            <Link
              href={detailHref}
              data-umami-event="pick_to_species"
              data-umami-event-species={pick.slug}
            >
              <em>{pick.name}</em>
            </Link>
          ) : (
            <em>{pick.name}</em>
          )}
        </h3>
        <OriginAge pick={pick} />
        <p className="td-card__hook">{pick.hook}</p>
        {pick.listed !== null && pick.listed > 0 ? (
          <p className="td-card__listed">
            {(pick.listedLabel ?? pick.listed.toLocaleString())} listed on eBay now
          </p>
        ) : null}
        {dealLabel ? <p className="td-card__deal">{dealLabel}</p> : null}
        {listing ? <p className="td-card__listing">{listing.title}</p> : null}
        <PriceBand pick={pick} />
        {pick.listed === 0 ? (
          <p className="td-card__listed">No listings right now</p>
        ) : (
        <a
          className="td-ebay-btn"
          href={listing ? listing.url : ebaySearchUrl(pick.ebayQuery, ebaySort)}
          target="_blank"
          rel="sponsored nofollow noopener"
          data-umami-event="pick_to_ebay"
          data-umami-event-species={pick.slug}
        >
          {listing ? `Buy this one — $${listing.price} →` : "See on eBay →"}
        </a>
        )}
      </div>
    </article>
  );
}
