import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, ebaySearchUrl, priceTrend, SNAPSHOT_DATE, type Pick } from "../../../lib/toolsDemo";
import { SITE_URL, SITE_NAME } from "../../../lib/site";
import JsonLd from "../../components/JsonLd";
import { breadcrumbSchema, itemListSchema } from "../../../lib/schema";
import { pickDetailHref } from "../../../lib/toolsDemo";

export const revalidate = false;

export const metadata: Metadata = {
  title: `Fossil Price Checker — What Should You Pay? | ${SITE_NAME}`,
  description:
    "Fossil price checker: sampled typical asking prices for the trilobites, ammonites and shark teeth people actually buy, with weekly price-trend tracking now running.",
  alternates: { canonical: "/tools/price-checker" },
  openGraph: {
    type: "website",
    title: "Fossil Price Checker — What Should You Pay?",
    description:
      "Sampled typical prices before you bid, and trend tracking so you know whether to buy now or wait.",
    url: `${SITE_URL}/tools/price-checker`,
    siteName: SITE_NAME,
    locale: "en_US",
  },
};

// Unique sampled picks across all categories/dimensions, cheapest typical first.
function sampledPicks(): Pick[] {
  const seen = new Map<string, Pick>();
  for (const c of CATEGORIES)
    for (const d of c.dimensions)
      for (const p of d.picks)
        if (p.typical && !seen.has(p.slug)) seen.set(p.slug, p);
  const num = (p: Pick) => Number((p.typical ?? "").replace(/[^0-9.]/g, "")) || 0;
  return [...seen.values()].sort((a, b) => num(a) - num(b));
}

export default function PriceCheckerPage() {
  const picks = sampledPicks();
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Shopping tools", path: "/tools" }, { name: "Price Checker", path: "/tools/price-checker" }])} />
      <JsonLd data={itemListSchema("Fossil typical prices", "/tools/price-checker", picks.map((p) => ({ name: p.name, path: pickDetailHref(p.slug) ?? undefined })))} />
      <section className="td-hero">
        <figure className="td-hero__img">
          {/* Dicranurus monstrosus — archive specimen, typical ~$1,300:
              the showpiece end of the price spectrum this page anchors. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/trilobites/dicranurus-monstrosus/06.webp" alt="Dicranurus monstrosus trilobite fossil with long spines" loading="eager" fetchPriority="high" decoding="async" />
          <figcaption>Dicranurus monstrosus · typical ~$1,300</figcaption>
        </figure>
        <p className="td-hero__kicker">Price Checker</p>
        <h1>Fossil price checker: am I overpaying?</h1>
        <p className="td-hero__sub">
          Typical asking prices sampled from eBay{SNAPSHOT_DATE ? ` on ${SNAPSHOT_DATE}` : ""} for the
          fossils people actually buy, refreshed weekly by API sampling.
          Week-over-week trend arrows appear once two weekly snapshots
          exist — until then every species is honestly labelled tracking.
          No invented trends.
        </p>
      </section>

      <section className="td-grid" aria-label="Sampled typical prices">
        {picks.map((p) => (
          <article key={p.slug} className="td-card">
            <div className="td-card__img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.cover.startsWith("http") ? p.cover : `/${p.cover}`} alt={`${p.name} fossil specimen`} loading="lazy" />
            </div>
            <div className="td-card__body">
              <h2 className="td-card__name"><em>{p.name}</em></h2>
              {p.origin || p.age ? (
                <p className="td-card__origin">
                  {[p.origin, p.age].filter(Boolean).join(" · ")}
                </p>
              ) : null}
              <p className="td-price__typical">
                Typical {p.typical}
                {p.low !== null ? ` · from $${p.low}` : ""}
              </p>
              {p.listed ? (
                <p className="td-card__listed">
                  {p.listed.toLocaleString()} listed on eBay
                  {SNAPSHOT_DATE ? ` · sampled ${SNAPSHOT_DATE}` : ""}
                  {(() => { const t = priceTrend(p.slug); return t ? ` · typical ${t.arrow} ${Math.abs(t.pct)}% vs last week` : " · trend tracking"; })()}
                </p>
              ) : null}
              <a
                className="td-ebay-btn"
                href={ebaySearchUrl(p.ebayQuery)}
                target="_blank"
                rel="sponsored nofollow noopener"
              >
                See on eBay →
              </a>
            </div>
          </article>
        ))}
      </section>

      <p className="td-footer">
        Asking prices, USD, sampled 2026-12-25 — a price anchor, not a
        valuation. Want the ranked shortlist instead?{" "}
        <Link href="/tools/best-picker">Open Best Picker →</Link>
      </p>
    </>
  );
}
