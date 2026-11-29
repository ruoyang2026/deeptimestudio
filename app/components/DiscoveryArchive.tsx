import Link from "next/link";
import { redirect } from "next/navigation";
import TrilobiteGrid, { type CardData } from "./TrilobiteGrid";
import {
  getOrders,
  getAges,
  periodsForAge,
  searchTrilobites,
  isDrillable,
  getCover,
  speciesImageAlt,
  imgSrc,
  trilobites,
  SITE_URL,
  SITE_NAME,
  GEOLOGIC_PERIODS,
} from "../../lib/trilobites";

type Props = {
  q?: string;
  order?: string;
  age?: string;
  page?: string;
};

const BASE_PATH = "/archive/trilobites";
const DETAIL_BASE = "/species";
const PAGE_SIZE = 48;
const TOP_ORDERS = 20;

function displayAge(age: string): string {
  if (!age) return "";
  const parens = age.match(/\(([^)]+)\)/g);
  if (parens && parens.length) {
    return parens.map((p) => p.slice(1, -1)).join(" to ");
  }
  for (const period of GEOLOGIC_PERIODS) {
    if (age.includes(period)) return period;
  }
  return age;
}

function chipHref(params: { q?: string; order?: string; age?: string }): string {
  const sp = new URLSearchParams();
  if (params.q) sp.set("q", params.q);
  if (params.order) sp.set("order", params.order);
  if (params.age) sp.set("age", params.age);
  const s = sp.toString();
  return s ? `${BASE_PATH}?${s}` : BASE_PATH;
}

function pageHref(params: {
  q?: string;
  order?: string;
  age?: string;
  page: number;
}): string {
  const sp = new URLSearchParams();
  if (params.q) sp.set("q", params.q);
  if (params.order) sp.set("order", params.order);
  if (params.age) sp.set("age", params.age);
  if (params.page > 1) sp.set("page", String(params.page));
  const s = sp.toString();
  return s ? `${BASE_PATH}?${s}` : BASE_PATH;
}

function paginationItems(current: number, total: number): Array<number | "ellipsis"> {
  if (total <= 1) return [];
  const pages = new Set<number>([1, total]);
  for (let page = current - 2; page <= current + 2; page += 1) {
    if (page >= 1 && page <= total) pages.add(page);
  }
  const sorted = [...pages].sort((a, b) => a - b);
  const items: Array<number | "ellipsis"> = [];
  sorted.forEach((page, index) => {
    if (index > 0 && page - sorted[index - 1] > 1) items.push("ellipsis");
    items.push(page);
  });
  return items;
}

export default function DiscoveryArchive({ q = "", order = "", age = "", page = "" }: Props) {
  const orders = getOrders();
  const ages = getAges();
  const all = searchTrilobites(q);
  const byOrder = order ? all.filter((t) => t.order === order) : all;
  const filtered = age ? byOrder.filter((t) => periodsForAge(t.age).includes(age)) : byOrder;
  const sorted = [...filtered].sort(
    (a, b) => Number(isDrillable(b.slug)) - Number(isDrillable(a.slug))
  );

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const parsedPage = Number.parseInt(page, 10);
  const requestedPage = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  if (requestedPage > totalPages) {
    redirect(pageHref({ q, order, age, page: totalPages }));
  }
  const currentPage = Math.min(requestedPage, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const endIndex = Math.min(startIndex + PAGE_SIZE, sorted.length);
  const pageItems = sorted.slice(startIndex, endIndex);
  const pagination = paginationItems(currentPage, totalPages);

  const cards: CardData[] = pageItems.map((t) => {
    const cover = getCover(t);
    const coverImg = t.images.find((i) => i.file === cover);
    return {
      id: t.id,
      slug: t.slug,
      order: t.order,
      scientificName: t.scientific_name,
      age: displayAge(t.age),
      distribution: t.distribution,
      cover: cover ? imgSrc(cover) : "",
      alt: speciesImageAlt(t.scientific_name, t.age, t.distribution),
      coverWidth: coverImg?.width,
      coverHeight: coverImg?.height,
      drillable: isDrillable(t.slug),
    };
  });

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/#collection`,
    url: SITE_URL,
    name: "Trilobites of the World",
    description:
      "A visual archive of 900+ trilobite species with fossil photographs, geological ages and scientific classification.",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: cards.filter((c) => c.drillable).length,
      itemListElement: cards
        .filter((c) => c.drillable)
        .map((c, i) => ({
          "@type": "ListItem",
          position: startIndex + i + 1,
          name: c.scientificName,
          url: `${SITE_URL}/species/${c.slug}`,
        })),
    },
  };

  return (
    <div className="tri-home-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <form method="get" action={BASE_PATH} className="search-bar">
        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="Search by species, genus, age, region..."
          className="search-bar__input"
          aria-label="Search trilobites"
        />
        {order ? <input type="hidden" name="order" value={order} /> : null}
        {age ? <input type="hidden" name="age" value={age} /> : null}
        <button type="submit" className="search-bar__btn">
          Search
        </button>
      </form>

      <div className="filter-panel">
        <nav className="tag-scroll-row" aria-label="Filter by geological age">
          <Link href={chipHref({ q, order, age: "" })} className={`tri-order-chip${!age ? " is-active" : ""}`}>
            All
            <span className="tri-order-chip__count">{all.length}</span>
          </Link>
          {ages.map(({ age: name, count }) => (
            <Link
              key={name}
              href={chipHref({ q, order, age: name })}
              className={`tri-order-chip${age === name ? " is-active" : ""}`}
            >
              {name}
              <span className="tri-order-chip__count">{count}</span>
            </Link>
          ))}
        </nav>

        <nav className="tag-scroll-row" aria-label="Filter by order">
          <Link href={chipHref({ q, order: "", age })} className={`tri-order-chip${!order ? " is-active" : ""}`}>
            All
            <span className="tri-order-chip__count">{all.length}</span>
          </Link>
          {orders.slice(0, TOP_ORDERS).map(({ order: name, count }) => (
            <Link
              key={name}
              href={chipHref({ q, order: name, age })}
              className={`tri-order-chip${order === name ? " is-active" : ""}`}
            >
              {name}
              <span className="tri-order-chip__count">{count}</span>
            </Link>
          ))}
        </nav>
      </div>

      <TrilobiteGrid species={cards} detailBase={DETAIL_BASE} />

      {filtered.length > 0 ? (
        <div className="tri-pagination">
          <p className="tri-pagination__summary">
            Showing {startIndex + 1}–{endIndex} of {filtered.length} species
          </p>
          {totalPages > 1 ? (
            <nav className="tri-pagination__nav" aria-label="Trilobite archive pagination">
              {currentPage > 1 ? (
                <Link
                  href={pageHref({ q, order, age, page: currentPage - 1 })}
                  className="tri-pagination__btn"
                  rel="prev"
                >
                  Prev
                </Link>
              ) : (
                <span className="tri-pagination__btn is-disabled" aria-disabled="true">
                  Prev
                </span>
              )}

              {pagination.map((item, index) =>
                item === "ellipsis" ? (
                  <span key={`ellipsis-${index}`} className="tri-pagination__ellipsis">
                    ...
                  </span>
                ) : item === currentPage ? (
                  <span
                    key={item}
                    className="tri-pagination__btn is-active"
                    aria-current="page"
                  >
                    {item}
                  </span>
                ) : (
                  <Link
                    key={item}
                    href={pageHref({ q, order, age, page: item })}
                    className="tri-pagination__btn"
                    aria-label={`Go to page ${item}`}
                  >
                    {item}
                  </Link>
                )
              )}

              {currentPage < totalPages ? (
                <Link
                  href={pageHref({ q, order, age, page: currentPage + 1 })}
                  className="tri-pagination__btn"
                  rel="next"
                >
                  Next
                </Link>
              ) : (
                <span className="tri-pagination__btn is-disabled" aria-disabled="true">
                  Next
                </span>
              )}
            </nav>
          ) : null}
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <div className="tri-empty">
          <p>No species match your search.</p>
        </div>
      ) : null}

      <footer className="tri-footer">
        <p>
          Data compiled from the <em>Illustration Guide to Trilobites</em> and the NIMRF
          Trilobite Visual Database (Batches 2–3). Images are for educational and reference
          purposes; original copyrights belong to the respective institutions and collectors.
        </p>
      </footer>
    </div>
  );
}
