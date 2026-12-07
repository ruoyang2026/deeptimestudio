import type { MetadataRoute } from "next";
import { trilobites, isDrillable } from "../lib/trilobites";
import { amphibians } from "../lib/amphibians";
import { ammonites, isDrillable as isAmmoniteDrillable } from "../lib/ammonites";
import { brachiopods, isDrillable as isBrachiopodDrillable } from "../lib/brachiopods";
import { triassicMarine } from "../lib/triassic-marine";
import {
  lastModifiedForSlug,
  UPDATES_LAST_GENERATED,
} from "../lib/updates";
import { SITE_URL } from "../lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/archive/trilobites`,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/archive/amphibians`,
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
      url: `${SITE_URL}/archive/triassic-marine`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/updates`,
      changeFrequency: "daily",
      priority: 0.9,
      lastModified: UPDATES_LAST_GENERATED || undefined,
    },
    {
      url: `${SITE_URL}/shop`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/privacy`,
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

  for (const a of amphibians) {
    entries.push({
      url: `${SITE_URL}/amphibians/${a.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
      lastModified: lastModifiedForSlug(a.slug),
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

  for (const tm of triassicMarine) {
    entries.push({
      url: `${SITE_URL}/triassic-marine/${tm.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
      lastModified: lastModifiedForSlug(tm.slug),
    });
  }

  return entries;
}
