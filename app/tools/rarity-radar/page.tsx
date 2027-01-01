import type { Metadata } from "next";
import Link from "next/link";
import { ebaySearchUrl, RARE_IN_STOCK } from "../../../lib/toolsDemo";
import PickCard from "../../components/PickCard";
import { SITE_URL, SITE_NAME } from "../../../lib/site";
import JsonLd from "../../components/JsonLd";
import { breadcrumbSchema, itemListSchema } from "../../../lib/schema";

export const revalidate = false;

export const metadata: Metadata = {
  title: `Rare Fossils for Sale — Rarity Radar | ${SITE_NAME}`,
  description:
    "Rare fossils for sale, tracked: the species that almost never appear on eBay — Kootenia, Helicoprion, Terataspis — watched weekly so a sudden listing doesn't slip past.",
  alternates: { canonical: "/tools/rarity-radar" },
  openGraph: {
    type: "website",
    title: "Rare Fossils for Sale — Rarity Radar",
    description:
      "The fossils that almost never appear, watched weekly. When one lists, that's the alert.",
    url: `${SITE_URL}/tools/rarity-radar`,
    siteName: SITE_NAME,
    locale: "en_US",
  },
};

// Watchlist from the 2026-12-25 eBay sample: zero live listings.
// Checked weekly; 0 → listed is the alert. Nothing here is for sale
// through us — links go to live eBay search.
const WATCHLIST = [
  {
    name: "Kootenia",
    note: "Cambrian trilobite, a collection-path classic — zero genuine listings at last check.",
    query: "Kootenia fossil",
    cover: "/trilobites/kootenia-yui/01.webp",
  },
  {
    name: "Helicoprion",
    note: "The spiral-toothed Permian shark relative. Tooth whorls surface rarely and sell fast.",
    query: "Helicoprion fossil",
    cover: "/images/shark-teeth/helicoprion-bessonowi/01.webp",
  },
  {
    name: "Terataspis grandis",
    note: "Giant spiny Devonian trilobite from New York — no listings at last check.",
    query: "Terataspis grandis fossil",
    cover: "/trilobites/terataspis-grandis/02.webp",
  },
];

export default function RarityRadarPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Shopping tools", path: "/tools" }, { name: "Rarity Radar", path: "/tools/rarity-radar" }])} />
      <JsonLd data={itemListSchema("Rare fossils tracked", "/tools/rarity-radar", [...RARE_IN_STOCK, ...WATCHLIST].map((w) => ({ name: w.name })))} />
      <section className="td-hero">
        <figure className="td-hero__img">
          {/* Helicoprion tooth whorl — archive specimen; the spiral that
              almost never lists is exactly what this page watches for. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/shark-teeth/helicoprion-bessonowi/01.webp" alt="Helicoprion spiral tooth whorl fossil" loading="eager" fetchPriority="high" decoding="async" />
          <figcaption>Helicoprion tooth whorl · 0 listed at last check</figcaption>
        </figure>
        <p className="td-hero__kicker">Rarity Radar</p>
        <h1>Rare fossils for sale — when they finally appear</h1>
        <p className="td-hero__sub">
          Static rarity grades are worthless; timing is everything. Below:
          scarce species with live listings right now, then the watchlist
          that had <strong>zero live eBay listings</strong> when sampled
          on 2026-12-25. We re-check weekly — the moment one appears, it
          shows up here with a timestamp.
        </p>
      </section>

      {/* Same scarce-but-buyable set as the homepage Rare shelf. */}
      <section className="td-dim-row" aria-label="Rare fossils with live listings">
        <div className="td-dim-row__head">
          <h2>💎 Rare &amp; Listed Now</h2>
        </div>
        <p className="td-dim-blurb">
          Scarce species that actually have live listings right now —
          counts checked 2026-12-25, re-checked weekly.
        </p>
        <div className="td-grid td-grid--row">
          {RARE_IN_STOCK.map((pick) => (
            <PickCard
              key={pick.slug}
              pick={pick}
              dealLabel={`Only ${pick.listed} listed · checked 2026-12-25`}
            />
          ))}
        </div>
      </section>

      <section className="td-dim-row" aria-label="Rare fossil watchlist">
        <div className="td-dim-row__head">
          <h2>👀 Watching — not listed right now</h2>
        </div>
        <p className="td-dim-blurb">
          Zero genuine listings at last check. When one appears, that is
          the alert.
        </p>
      </section>

      <section className="td-grid" aria-label="Rare fossil watchlist cards">
        {WATCHLIST.map((w) => (
          <article key={w.name} className="td-card">
            <div className="td-card__img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={w.cover} alt={`${w.name} fossil specimen`} loading="lazy" />
            </div>
            <div className="td-card__body">
              <h2 className="td-card__name"><em>{w.name}</em></h2>
              <p className="td-card__hook">{w.note}</p>
              <p className="td-card__listed">
                0 listed · last checked 2026-12-25 · weekly tracking running
              </p>
              <a
                className="td-ebay-btn"
                href={ebaySearchUrl(w.query)}
                target="_blank"
                rel="sponsored nofollow noopener"
              >
                Check eBay now →
              </a>
            </div>
          </article>
        ))}
      </section>

      <p className="td-footer">
        Want fossils you can actually buy today?{" "}
        <Link href="/tools/best-picker">Open Best Picker →</Link>
      </p>
    </>
  );
}
