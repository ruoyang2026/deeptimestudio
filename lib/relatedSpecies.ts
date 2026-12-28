// Related-species internal links (2026-12-28 orphan-page audit).
// Every species page already gets one archive A–Z index link plus
// prev/next pager links, but the old related picker always took the
// first 6 same-genus / same-order species in data order — so 431
// trilobites, 357 ammonites, 462 brachiopods and 43 shark taxa received
// zero related-species inlinks while head-of-list species collected
// hundreds. This picker keeps relevance tiers (genus → family → order →
// same period → collecting tier → rest) but takes a ring window (the
// next species after itself within the tier, wrapping around) so
// inlinks spread across the tier, then repairs any species still left
// with zero related inlinks by swapping it into a relative's list in
// place of a species that already has several. The full assignment is
// computed once per archive and cached for the build.

export function familyOf(classification: string | undefined): string {
  const m = (classification || "").match(/Family\s+([A-Za-z]+)/);
  return m ? m[1] : "";
}

/** Orders that are really "unplaced" buckets, not a shared lineage. */
const PLACEHOLDER_ORDERS = new Set([
  "",
  "Brachiopoda",
  "Ammonoidea",
  "Order Uncertain",
  "Unclassified",
]);

export type RelatedTaxon = {
  slug: string;
  genus?: string;
  order?: string;
  classification?: string;
  /** Geological period label for the same-age tier, "" when unknown. */
  period?: string;
  /** Shark-tooth collecting tier. */
  tier?: number;
};

/** How closely two taxa are related; lower is closer. */
function relationRank<T extends RelatedTaxon>(a: T, b: T): number {
  if (a.genus && a.genus === b.genus) return 0;
  const fa = familyOf(a.classification);
  if (fa && fa === familyOf(b.classification)) return 1;
  if (a.order && !PLACEHOLDER_ORDERS.has(a.order) && a.order === b.order)
    return 2;
  if (a.period && a.period === b.period) return 3;
  if (a.tier !== undefined && a.tier === b.tier) return 4;
  return 5;
}

function basePicks<T extends RelatedTaxon>(
  self: T,
  all: T[],
  indexOf: Map<string, number>,
  count: number,
): T[] {
  const selfIndex = indexOf.get(self.slug) ?? 0;
  const pool = all.filter((s) => s.slug !== self.slug);
  const picked: T[] = [];
  const seen = new Set<string>();
  for (let rank = 0; rank <= 5 && picked.length < count; rank++) {
    const tier = pool.filter(
      (s) => !seen.has(s.slug) && relationRank(self, s) === rank,
    );
    if (!tier.length) continue;
    // Ring window: start at the first tier member after this species in
    // data order (wrapping), so neighbours link onwards around the ring
    // instead of everyone linking to the tier's first entries.
    const start =
      tier.filter((s) => (indexOf.get(s.slug) ?? 0) < selfIndex).length %
      tier.length;
    const rotated = [...tier.slice(start), ...tier.slice(0, start)];
    for (const s of rotated) {
      if (picked.length >= count) break;
      picked.push(s);
      seen.add(s.slug);
    }
  }
  return picked;
}

const assignmentCache = new Map<string, Map<string, string[]>>();

function assignment<T extends RelatedTaxon>(
  all: T[],
  count: number,
): Map<string, string[]> {
  const key = `${count}:${all.length}:${all[0]?.slug}:${all[all.length - 1]?.slug}`;
  const cached = assignmentCache.get(key);
  if (cached) return cached;

  const indexOf = new Map(all.map((s, i) => [s.slug, i]));
  const picks = new Map<string, string[]>(
    all.map((s) => [
      s.slug,
      basePicks(s, all, indexOf, count).map((p) => p.slug),
    ]),
  );
  const inbound = new Map<string, number>(all.map((s) => [s.slug, 0]));
  for (const list of picks.values())
    for (const slug of list) inbound.set(slug, (inbound.get(slug) ?? 0) + 1);

  // Repair: any species with zero related inlinks is swapped into the
  // list of its closest relative that currently links to a species with
  // inlinks to spare (never creating a new zero).
  for (const orphan of all) {
    if ((inbound.get(orphan.slug) ?? 0) > 0) continue;
    const donors = all
      .filter((d) => d.slug !== orphan.slug && !picks.get(d.slug)!.includes(orphan.slug))
      .sort(
        (a, b) =>
          relationRank(orphan, a) - relationRank(orphan, b) ||
          (indexOf.get(a.slug) ?? 0) - (indexOf.get(b.slug) ?? 0),
      );
    for (const donor of donors) {
      const list = picks.get(donor.slug)!;
      let victim = -1;
      let victimInbound = 1; // only displace species with >= 2 inlinks
      list.forEach((slug, i) => {
        const n = inbound.get(slug) ?? 0;
        if (n > victimInbound) {
          victimInbound = n;
          victim = i;
        }
      });
      if (victim === -1) continue;
      inbound.set(list[victim], victimInbound - 1);
      list[victim] = orphan.slug;
      inbound.set(orphan.slug, 1);
      break;
    }
  }
  assignmentCache.set(key, picks);
  return picks;
}

/**
 * Pick up to `count` related taxa from `all` (which includes `self`).
 * Tier order: same genus, same family, same real order, same period,
 * same collecting tier, then the rest of the archive as fallback so a
 * page is never left without related links.
 */
export function pickRelated<T extends RelatedTaxon>(
  self: T,
  all: T[],
  count = 6,
): T[] {
  const bySlug = new Map(all.map((s) => [s.slug, s]));
  const slugs = assignment(all, count).get(self.slug) ?? [];
  return slugs
    .map((slug) => bySlug.get(slug))
    .filter((s): s is T => !!s);
}
