import type { MetadataRoute } from "next";
import { trilobites, isDrillable } from "../lib/trilobites";
import { ammonites, isDrillable as isAmmoniteDrillable } from "../lib/ammonites";
import { brachiopods, isDrillable as isBrachiopodDrillable } from "../lib/brachiopods";
import {
  lastModifiedForSlug,
  UPDATES_LAST_GENERATED,
} from "../lib/updates";
import { SITE_URL } from "../lib/site";
import { GUIDES } from "../lib/guides";
import { sharkTeeth } from "../lib/sharkTeeth";
import { dinosaurs } from "../lib/dinosaurs";
import { COLLECT_NODES } from "../lib/collectTrilobites";
import { AMMONITE_NODES } from "../lib/collectAmmonites";
import { CATEGORIES } from "../lib/toolsDemo";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/identify`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/archive/trilobites`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/archive/ammonites`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/archive/brachiopods`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/archive/shark-teeth`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/archive/dinosaurs`,
      changeFrequency: "weekly",
      priority: 0.9,
      lastModified: "2026-12-26",
    },
    {
      url: `${SITE_URL}/updates`,
      changeFrequency: "weekly",
      priority: 0.9,
      lastModified: UPDATES_LAST_GENERATED || undefined,
    },
    {
      url: `${SITE_URL}/shop`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/guides`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/collect`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/collect/trilobites`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...COLLECT_NODES.map((n) => ({
      url: `${SITE_URL}/collect/trilobites/${n.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${SITE_URL}/collect/ammonites`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...AMMONITE_NODES.map((n) => ({
      url: `${SITE_URL}/collect/ammonites/${n.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...GUIDES.map((g) => ({
      url: `${SITE_URL}/guides/${g.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      lastModified: "2026-12-28",
    })),
    // Shopping Tools: hub + Best Picker + category×dimension drill-downs
    // (4 categories incl. dinosaur-teeth × 7 dimensions = 28, from CATEGORIES so new
    // dimensions enter the sitemap automatically) + Price Checker + Rarity Radar.
    {
      url: `${SITE_URL}/tools`,
      changeFrequency: "weekly",
      priority: 0.95,
      lastModified: "2026-12-28",
    },
    {
      url: `${SITE_URL}/tools/best-picker`,
      changeFrequency: "weekly",
      priority: 0.95,
      lastModified: "2026-12-28",
    },
    ...CATEGORIES.flatMap((c) =>
      c.dimensions.map((d) => ({
        url: `${SITE_URL}/tools/best-picker/${c.id}/${d.id}`,
        changeFrequency: "weekly" as const,
        priority: 0.85,
        lastModified: "2026-12-28",
      }))
    ),
    {
      url: `${SITE_URL}/tools/price-checker`,
      changeFrequency: "weekly",
      priority: 0.9,
      lastModified: "2026-12-28",
    },
    {
      url: `${SITE_URL}/tools/rarity-radar`,
      changeFrequency: "weekly",
      priority: 0.9,
      lastModified: "2026-12-28",
    },
    {
      url: `${SITE_URL}/image-licensing`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  for (const t of trilobites) {
    if (!isDrillable(t.slug)) continue;
    entries.push({
      url: `${SITE_URL}/species/${t.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
      lastModified: lastModifiedForSlug(t.slug),
    });
  }

  for (const a of ammonites) {
    if (!isAmmoniteDrillable(a.slug)) continue;
    entries.push({
      url: `${SITE_URL}/ammonites/${a.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
      lastModified: lastModifiedForSlug(a.slug),
    });
  }

  for (const b of brachiopods) {
    if (!isBrachiopodDrillable(b.slug)) continue;
    entries.push({
      url: `${SITE_URL}/brachiopods/${b.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
      lastModified: lastModifiedForSlug(b.slug),
    });
  }

  for (const t of sharkTeeth) {
    entries.push({
      url: `${SITE_URL}/shark-teeth/${t.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const t of dinosaurs) {
    entries.push({
      url: `${SITE_URL}/dinosaurs/${t.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
      lastModified: "2026-12-26",
    });
  }

  // Dedupe guard: a slug present in two source lists must not emit
  // duplicate <loc> entries (GSC flags them as duplicate URLs).
  const seen = new Set<string>();
  return entries.filter((e) => {
    if (seen.has(e.url)) return false;
    seen.add(e.url);
    return true;
  });
}
