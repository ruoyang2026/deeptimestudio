import { SITE_URL } from "./site";

// Shared structured-data builders (2026-12-28 SEO batch): BreadcrumbList
// for archive / tools / guide index pages, ItemList for ranked/list pages.
// Species and guide detail pages already carry their own breadcrumb/FAQ
// schema; archive components already carry CollectionPage+ItemList.

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.path === "/" ? SITE_URL : `${SITE_URL}${c.path}`,
    })),
  };
}

export type ListEntry = { name: string; path?: string };

export function itemListSchema(name: string, path: string, items: ListEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    url: `${SITE_URL}${path}`,
    numberOfItems: items.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      ...(it.path ? { url: `${SITE_URL}${it.path}` } : {}),
    })),
  };
}
