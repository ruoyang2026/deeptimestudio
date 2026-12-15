import Link from "next/link";
import TrilobiteGrid, { type CardData } from "./TrilobiteGrid";
import {
  sharkTeeth,
  searchSharkTeeth,
  sharkImageAlt,
  SHARK_TOTAL,
  SHARK_PHOTOS,
  SITE_URL,
  SITE_NAME,
} from "../../lib/sharkTeeth";

type Props = { q?: string; tier?: string; page?: string };

const PAGE_SIZE = 48;

function chipHref(params: { q?: string; tier?: string }): string {
  const sp = new URLSearchParams();
  if (params.q) sp.set("q", params.q);
  if (params.tier) sp.set("tier", params.tier);
  const s = sp.toString();
  return s ? `/archive/shark-teeth?${s}` : "/archive/shark-teeth";
}

function pageHref(params: { q?: string; tier?: string; page: number }): string {
  const sp = new URLSearchParams();
  if (params.q) sp.set("q", params.q);
  if (params.tier) sp.set("tier", params.tier);
  if (params.page > 1) sp.set("page", String(params.page));
  const s = sp.toString();
  return s ? `/archive/shark-teeth?${s}` : "/archive/shark-teeth";
}

const TIERS = [
  { tier: "1", label: "Core collecting taxa" },
  { tier: "2", label: "Collector layer" },
  { tier: "3", label: "Specialist / look-alike layer" },
];

export default function SharkTeethArchive({ q = "", tier = "", page = "" }: Props) {
  const all = searchSharkTeeth(q);
  const filtered = tier ? all.filter((t) => String(t.tier) === tier) : all;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const parsedPage = Number.parseInt(page, 10);
  const currentPage = Math.min(
    Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1,
    totalPages
  );
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(startIndex, startIndex + PAGE_SIZE);

  const cards: CardData[] = pageItems.map((t) => ({
    id: t.id,
    slug: t.slug,
    order: t.common_name || "Shark tooth",
    scientificName: t.scientific_name,
    age: t.age,
    distribution: t.extant ? "Extant species, fossil teeth recorded" : "Extinct",
    cover: t.cover,
    alt: sharkImageAlt(t),
    coverWidth: t.images[0]?.width || undefined,
    coverHeight: t.images[0]?.height || undefined,
    drillable: true,
  }));

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/archive/shark-teeth#collection`,
    url: `${SITE_URL}/archive/shark-teeth`,
    name: "Fossil Shark Teeth Visual Database",
    description: `A visual archive of ${SHARK_TOTAL} commonly collected fossil shark tooth taxa with ${SHARK_PHOTOS} specimen photographs, geological ages and identification data.`,
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: filtered.length,
      itemListElement: cards.map((c, i) => ({
        "@type": "ListItem",
        position: startIndex + i + 1,
        name: c.scientificName,
        url: `${SITE_URL}/shark-teeth/${c.slug}`,
      })),
    },
  };

  return (
    <div className="tri-home-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <header className="tri-detail__hero">
        <div className="tri-detail__head">
          <div>
            <div className="tri-detail__order">Visual Archive</div>
            <h1 className="tri-detail__title">Fossil Shark Teeth</h1>
            <p className="tri-detail__taxonomy">
              {SHARK_TOTAL} commonly collected shark tooth taxa documented with{" "}
              {SHARK_PHOTOS} specimen photographs. Every photo is
              license-clean (public domain, CC0, CC BY or CC BY-SA) with
              per-image credit on each taxon page. Age and occurrence data
              from the Paleobiology Database (CC BY 4.0).
            </p>
          </div>
        </div>
      </header>

      <form method="get" action="/archive/shark-teeth" className="search-bar">
        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="Search by species, common name, synonym, age..."
          className="search-bar__input"
          aria-label="Search shark tooth taxa"
        />
        {tier ? <input type="hidden" name="tier" value={tier} /> : null}
        <button type="submit" className="search-bar__btn">
          Search
        </button>
      </form>

      <div className="filter-panel">
        <nav className="tag-scroll-row" aria-label="Filter by collecting tier">
          <Link href={chipHref({ q, tier: "" })} className={`tri-order-chip${!tier ? " is-active" : ""}`}>
            All
            <span className="tri-order-chip__count">{all.length}</span>
          </Link>
          {TIERS.map(({ tier: value, label }) => (
            <Link
              key={value}
              href={chipHref({ q, tier: value })}
              className={`tri-order-chip${tier === value ? " is-active" : ""}`}
            >
              {label}
              <span className="tri-order-chip__count">
                {all.filter((t) => String(t.tier) === value).length}
              </span>
            </Link>
          ))}
        </nav>
      </div>

      <TrilobiteGrid species={cards} detailBase="/shark-teeth" />

      {filtered.length > 0 ? (
        <div className="tri-pagination">
          <p className="tri-pagination__summary">
            Showing {startIndex + 1}–{startIndex + pageItems.length} of{" "}
            {filtered.length} taxa
          </p>
          {totalPages > 1 ? (
            <nav className="tri-pagination__nav" aria-label="Shark teeth archive pagination">
              {currentPage > 1 ? (
                <Link href={pageHref({ q, tier, page: currentPage - 1 })} className="tri-pagination__btn" rel="prev">
                  Prev
                </Link>
              ) : (
                <span className="tri-pagination__btn is-disabled" aria-disabled="true">Prev</span>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((item) =>
                item === currentPage ? (
                  <span key={item} className="tri-pagination__btn is-active" aria-current="page">{item}</span>
                ) : (
                  <Link key={item} href={pageHref({ q, tier, page: item })} className="tri-pagination__btn" aria-label={`Go to page ${item}`}>
                    {item}
                  </Link>
                )
              )}
              {currentPage < totalPages ? (
                <Link href={pageHref({ q, tier, page: currentPage + 1 })} className="tri-pagination__btn" rel="next">
                  Next
                </Link>
              ) : (
                <span className="tri-pagination__btn is-disabled" aria-disabled="true">Next</span>
              )}
            </nav>
          ) : null}
        </div>
      ) : (
        <div className="tri-empty">
          <p>No taxa match your search.</p>
        </div>
      )}

      <footer className="tri-footer">
        <p>
          Photographs from Wikimedia Commons and museum collections via GBIF
          (NHM London, Yale Peabody Museum, Smithsonian and others), each
          under its stated license with credit on the taxon page. Age and
          occurrence data: Paleobiology Database, CC BY 4.0. This is a guide
          to commonly collected fossil shark teeth, not a complete catalogue
          of all fossil shark species.
        </p>
      </footer>
    </div>
  );
}
