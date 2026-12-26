import Link from "next/link";
import TrilobiteGrid, { type CardData } from "./TrilobiteGrid";
import {
  dinosaurs,
  searchDinosaurs,
  dinoImageAlt,
  DINO_TOTAL,
  DINO_PHOTOS,
  SITE_URL,
  SITE_NAME,
} from "../../lib/dinosaurs";
import { sampledPrice } from "../../lib/toolsDemo";

type Props = { q?: string; group?: string; page?: string };

const PAGE_SIZE = 48;
const GROUPS = [
  "Theropod",
  "Sauropod",
  "Herbivorous dinosaur",
  "Mesozoic marine reptile",
  "Prosauropod",
  "Mesozoic marine fish",
];

function chipHref(params: { q?: string; group?: string }): string {
  const sp = new URLSearchParams();
  if (params.q) sp.set("q", params.q);
  if (params.group) sp.set("group", params.group);
  const s = sp.toString();
  return s ? `/archive/dinosaurs?${s}` : "/archive/dinosaurs";
}

function pageHref(params: { q?: string; group?: string; page: number }): string {
  const sp = new URLSearchParams();
  if (params.q) sp.set("q", params.q);
  if (params.group) sp.set("group", params.group);
  if (params.page > 1) sp.set("page", String(params.page));
  const s = sp.toString();
  return s ? `/archive/dinosaurs?${s}` : "/archive/dinosaurs";
}

export default function DinosaursArchive({ q = "", group = "", page = "" }: Props) {
  const all = searchDinosaurs(q);
  const filtered = group ? all.filter((t) => t.group === group) : all;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const parsedPage = Number.parseInt(page, 10);
  const currentPage = Math.min(
    Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1,
    totalPages
  );
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(startIndex, startIndex + PAGE_SIZE);

  const cards: CardData[] = pageItems.map((t) => {
    // Same listing-count source as the detail page: weekly API snapshot
    // when sampled, else the category-filtered count from the source json.
    const listed = sampledPrice(t.slug, t.name)?.listed ?? t.listed;
    return {
    id: t.id,
    slug: t.slug,
    order: t.group,
    scientificName: t.name,
    age: t.age,
    distribution: listed > 0 ? `${listed.toLocaleString()} teeth listed on eBay` : t.distribution,
    cover: t.cover,
    alt: dinoImageAlt(t),
    coverWidth: 800,
    coverHeight: 600,
    drillable: true,
    };
  });

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/archive/dinosaurs#collection`,
    url: `${SITE_URL}/archive/dinosaurs`,
    name: "Dinosaurs & Mesozoic Marine Reptiles Visual Database",
    description: `A visual archive of ${DINO_TOTAL} dinosaur and Mesozoic marine reptile taxa with restorations, fossil tooth photographs, geological ages and live eBay tooth listing counts.`,
    isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: filtered.length,
      itemListElement: cards.map((c, i) => ({
        "@type": "ListItem",
        position: startIndex + i + 1,
        name: c.scientificName,
        url: `${SITE_URL}/dinosaurs/${c.slug}`,
      })),
    },
  };

  return (
    <div className="tri-home-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <header className="tri-detail__hero">
        <div className="tri-detail__head">
          <div>
            <div className="tri-detail__order">Visual Archive</div>
            <h1 className="tri-detail__title">Dinosaurs &amp; Mesozoic Marine Reptiles</h1>
            <p className="tri-detail__taxonomy">
              {DINO_TOTAL} famous dinosaur and Mesozoic marine reptile taxa
              documented with {DINO_PHOTOS} license-clean restorations and
              fossil tooth photographs, geological ages, and live eBay tooth
              listing counts checked 2026-12-26. Every image is credited per
              image on each taxon page.
            </p>
          </div>
        </div>
      </header>

      <form method="get" action="/archive/dinosaurs" className="search-bar">
        <input type="text" name="q" defaultValue={q} placeholder="Search by name, group, age, distribution..." className="search-bar__input" aria-label="Search dinosaurs" />
        {group ? <input type="hidden" name="group" value={group} /> : null}
        <button type="submit" className="search-bar__btn">Search</button>
      </form>

      <div className="filter-panel">
        <nav className="tag-scroll-row" aria-label="Filter by group">
          <Link href={chipHref({ q, group: "" })} className={`tri-order-chip${!group ? " is-active" : ""}`}>
            All<span className="tri-order-chip__count">{all.length}</span>
          </Link>
          {GROUPS.map((g) => (
            <Link key={g} href={chipHref({ q, group: g })} className={`tri-order-chip${group === g ? " is-active" : ""}`}>
              {g}s<span className="tri-order-chip__count">{all.filter((t) => t.group === g).length}</span>
            </Link>
          ))}
        </nav>
      </div>

      <TrilobiteGrid species={cards} detailBase="/dinosaurs" variant="dinosaur" />

      {filtered.length > 0 ? (
        <div className="tri-pagination">
          <p className="tri-pagination__summary">Showing {startIndex + 1}–{startIndex + pageItems.length} of {filtered.length} taxa</p>
          {totalPages > 1 ? (
            <nav className="tri-pagination__nav" aria-label="Dinosaurs archive pagination">
              {currentPage > 1 ? <Link href={pageHref({ q, group, page: currentPage - 1 })} className="tri-pagination__btn" rel="prev">Prev</Link> : <span className="tri-pagination__btn is-disabled" aria-disabled="true">Prev</span>}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((item) =>
                item === currentPage ? <span key={item} className="tri-pagination__btn is-active" aria-current="page">{item}</span> : <Link key={item} href={pageHref({ q, group, page: item })} className="tri-pagination__btn" aria-label={`Go to page ${item}`}>{item}</Link>
              )}
              {currentPage < totalPages ? <Link href={pageHref({ q, group, page: currentPage + 1 })} className="tri-pagination__btn" rel="next">Next</Link> : <span className="tri-pagination__btn is-disabled" aria-disabled="true">Next</span>}
            </nav>
          ) : null}
        </div>
      ) : (
        <div className="tri-empty"><p>No taxa match your search.</p></div>
      )}

      <footer className="tri-footer">
        <p>
          Restorations and tooth photographs from Wikimedia Commons, each
          under its stated license (public domain, CC0, CC BY or CC BY-SA)
          with credit on the taxon page. eBay tooth listing counts sampled
          2026-12-26 and refreshed weekly. This archive covers famous,
          commonly collected taxa, not every named dinosaur.
        </p>
      </footer>
    </div>
  );
}
