#!/usr/bin/env node
// eBay Browse API weekly snapshot for the Best Picker recommendation pool.
//
// Credentials come ONLY from environment variables (GitHub Actions secrets):
//   EBAY_APP_ID   (App ID / Client ID)
//   EBAY_CERT_ID  (Cert ID / Client Secret)
// Never hard-code them here.
//
// Usage:
//   node scripts/ebay-snapshot.mjs              # run a snapshot
//   node scripts/ebay-snapshot.mjs --list-queries  # print pool, no API calls
//
// Output: appends one dated entry to data/ebay-snapshots.json (history is
// kept; re-running on the same UTC date replaces that date's entry so the
// workflow stays idempotent). Prices are asking prices in USD from the
// first 50 Best-Match results, pollution titles excluded (see below).
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "data", "ebay-snapshots.json");

// Titles that are not a real fossil specimen for sale.
const POLLUTION = [
  "stamp", "postage", "replica", "poster", "print", "t-shirt", "tshirt",
  "shirt", "mug", "sticker", "keychain", "plush", "toy", "model kit",
  "book", "magazine", "coin", "card", "postcard", "painting", "art print",
  "digital", "download", "svg", "embroidery", "patch", "pin badge",
  "necklace", "earring", "bracelet", "ring ", "costume", "mask",
  "parts only", "for parts", "fragment lot", "rough lot",
  // 2026-12-26 first-run pollution: name plates / labels / display gear
  // were the cheapest "specimens" for several species.
  "name plate", "nameplate", "label", "plaque", "sign", "decal", "magnet",
  "display stand", "display case", "stand only", "base only", "ornament",
  "figurine", "statue", "sculpture", "jewelry", "jewellery", "pendant",
  // phase 2 (2026-12-27): casts/molds, fragments, bulk lots
  "cast", "mold", "mould", "fragment", "partial tooth", "wholesale",
  "bulk lot", "lot of", "mixed lot", "grab bag", "rough", "unprepped lot",
];

function readLib(name) {
  return readFileSync(join(ROOT, "lib", name), "utf8");
}

// Build slug -> ebayQuery from lib/toolsDemo.ts, mirroring how the site
// itself derives queries:
//   entryPick({ slug, ..., ebayQuery: "..." })   explicit literal
//   shark("slug", "Name", ...)                   -> "Name tooth fossil"
//   fromNode("slug", ...)                        -> "<collect node name> fossil"
function loadPool() {
  const demo = readLib("toolsDemo.ts");
  const pool = new Map();

  // Explicit entryPick literals: slug appears before ebayQuery in the block.
  const entryRe = /slug:\s*"([a-z0-9-]+)"[\s\S]*?ebayQuery:\s*"([^"]+)"/g;
  for (const m of demo.matchAll(entryRe)) {
    if (!pool.has(m[1])) pool.set(m[1], m[2]);
  }

  for (const m of demo.matchAll(/shark\("([a-z0-9-]+)",\s*"([^"]+)"/g)) {
    pool.set(m[1], `${m[2]} tooth fossil`);
  }

  // Dinosaur-teeth picks: dino("slug", "Name", ...) -> "Name tooth fossil"
  // (mirrors the dino() helper in lib/toolsDemo.ts; without this the 16
  // dinosaur picks added 2026-12-26 never enter the sampling pool).
  for (const m of demo.matchAll(/\bdino\("([a-z0-9-]+)",\s*"([^"]+)"/g)) {
    pool.set(m[1], `${m[2]} tooth fossil`);
  }

  // Collect-node names for fromNode picks.
  const names = new Map();
  for (const file of ["collectTrilobites.ts", "collectAmmonites.ts"]) {
    const src = readLib(file);
    for (const m of src.matchAll(/slug:\s*"([a-z0-9-]+)",\s*\n\s*name:\s*"([^"]+)"/g)) {
      names.set(m[1], m[2]);
    }
  }
  for (const m of demo.matchAll(/fromNode\("([a-z0-9-]+)"/g)) {
    const slug = m[1];
    if (pool.has(slug)) continue;
    const name = names.get(slug);
    if (!name) {
      console.error(`warn: no collect-node name for ${slug}, skipping`);
      continue;
    }
    pool.set(slug, `${name.replace(/ sp\.$/, "")} fossil`);
  }

  // Phase 2: rare watchlist always sampled so 0 -> listed is detected
  // (Rarity Radar), even though they are not recommendation picks.
  for (const [slug, query] of [
    ["kootenia", "Kootenia fossil"],
    ["helicoprion", "Helicoprion fossil"],
    ["terataspis", "Terataspis fossil"],
  ]) pool.set(slug, query);

  return [...pool.entries()]
    .map(([slug, query]) => ({ slug, query }))
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

async function getToken(appId, certId) {
  const res = await fetch("https://api.ebay.com/identity/v1/oauth2/token", {
    method: "POST",
    headers: {
      Authorization: "Basic " + Buffer.from(`${appId}:${certId}`).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      scope: "https://api.ebay.com/oauth/api_scope",
    }),
  });
  if (!res.ok) {
    throw new Error(`token request failed: HTTP ${res.status} ${(await res.text()).slice(0, 300)}`);
  }
  const json = await res.json();
  if (!json.access_token) throw new Error("token response had no access_token");
  return json.access_token;
}

function median(sorted) {
  if (!sorted.length) return null;
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

const round2 = (n) => (n == null ? null : Math.round(n * 100) / 100);

// Tooth size from listing title, in inches (2026-12-28 size bands).
// Accepts: 1.14" / 2.5 inch / 3in / 2 1/2" / 1/2 inch / 6.35 cm / 45 mm.
// A bare number with no unit is never treated as a size. When several
// sizes appear, the largest is used (sellers headline the main tooth).
export function parseSizeInches(title) {
  const t = ` ${title.toLowerCase()} `;
  const found = [];
  const num = String.raw`(\d+(?:\.\d+)?(?:\s+\d+\/\d+)?|\d+\/\d+)`;
  const toVal = (s) =>
    s.trim().split(/\s+/).reduce((acc, part) => {
      if (part.includes("/")) {
        const [a, b] = part.split("/").map(Number);
        return acc + (b ? a / b : 0);
      }
      return acc + Number(part);
    }, 0);
  for (const m of t.matchAll(new RegExp(`${num}\\s*(?:"|″|in\\b|inch(?:es)?\\b)`, "g"))) {
    found.push(toVal(m[1]));
  }
  for (const m of t.matchAll(new RegExp(`${num}\\s*cm\\b`, "g"))) {
    found.push(toVal(m[1]) / 2.54);
  }
  for (const m of t.matchAll(new RegExp(`${num}\\s*mm\\b`, "g"))) {
    found.push(toVal(m[1]) / 25.4);
  }
  const sane = found.filter((v) => v >= 0.1 && v <= 12);
  return sane.length ? Math.max(...sane) : null;
}

export const SIZE_BANDS = [
  { key: "lt1", label: 'Under 1"', max: 1 },
  { key: "1to2", label: '1–2"', max: 2 },
  { key: "2to3", label: '2–3"', max: 3 },
  { key: "3plus", label: '3"+', max: Infinity },
];

// Per-band asking-price stats from kept listings whose title states a
// size. Bands with no sized listings are omitted — never estimated.
export function sizeBandStats(kept) {
  const bands = {};
  let sized = 0;
  for (const k of kept) {
    const size = parseSizeInches(k.item.title ?? "");
    if (size === null) continue;
    sized++;
    const band = SIZE_BANDS.find((b) => size < b.max) ?? SIZE_BANDS[SIZE_BANDS.length - 1];
    (bands[band.key] ??= []).push(k);
  }
  const out = {};
  for (const band of SIZE_BANDS) {
    const rows = bands[band.key];
    if (!rows?.length) continue;
    const prices = rows.map((r) => r.price).sort((a, b) => a - b);
    const fixed = rows
      .filter((r) => (r.item.buyingOptions ?? []).includes("FIXED_PRICE"))
      .map((r) => r.price)
      .sort((a, b) => a - b);
    out[band.key] = {
      label: band.label,
      count: rows.length,
      median: round2(median(prices)),
      lowFixed: round2(fixed[0] ?? null),
    };
  }
  return { sized, bands: out };
}

async function sampleSpecies(token, { slug, query }) {
  const url =
    "https://api.ebay.com/buy/browse/v1/item_summary/search?" +
    new URLSearchParams({ q: query, limit: "50" });
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      "X-EBAY-C-MARKETPLACE-ID": "EBAY_US",
    },
  });
  if (res.status === 429) {
    // Rate limit is a hard stop: do not keep hammering the API.
    throw new Error(`HTTP 429 rate limited at ${slug}; aborting run`);
  }
  if (!res.ok) {
    throw new Error(`search failed for ${slug}: HTTP ${res.status} ${(await res.text()).slice(0, 300)}`);
  }
  const json = await res.json();
  const items = json.itemSummaries ?? [];

  const kept = [];
  let excluded = 0;
  // The listing title must actually name the taxon (first query token).
  // Kills generic titles like "Fossils" that polluted the 2026-12-26 low.
  const taxonToken = query.split(" ")[0].toLowerCase();
  for (const item of items) {
    const title = (item.title ?? "").toLowerCase();
    if (!title.includes(taxonToken)) {
      excluded++;
      continue;
    }
    if (POLLUTION.some((kw) => title.includes(kw))) {
      excluded++;
      continue;
    }
    const price = Number(item.price?.value);
    if (!Number.isFinite(price) || item.price?.currency !== "USD") {
      excluded++;
      continue;
    }
    kept.push({ item, price });
  }
  kept.sort((a, b) => a.price - b.price);
  const prices = kept.map((k) => k.price);
  const lowest = kept[0];
  // "from" prices on cards must be a genuine Buy-It-Now, never an auction
  // starting bid, so track the cheapest fixed-price listing separately.
  const lowestFixed = kept.find(
    (k) => (k.item.buyingOptions ?? []).includes("FIXED_PRICE"),
  );

  return {
    query,
    total: json.total ?? null, // all listings eBay reports for the query
    returned: items.length,
    kept: kept.length,
    excluded,
    low: round2(prices[0] ?? null),
    lowFixed: round2(lowestFixed?.price ?? null),
    median: round2(median(prices)),
    high: round2(prices[prices.length - 1] ?? null),
    auctions: kept.filter((k) => (k.item.buyingOptions ?? []).includes("AUCTION")).length,
    sizeBands: sizeBandStats(kept),
    lowestListing: lowest
      ? {
          title: lowest.item.title ?? null,
          price: round2(lowest.price),
          itemId: lowest.item.itemId ?? null,
          url: lowest.item.itemWebUrl ?? null,
          buyingOptions: lowest.item.buyingOptions ?? [],
          itemEndDate: lowest.item.itemEndDate ?? null,
        }
      : null,
    lowestFixedListing: lowestFixed
      ? {
          title: lowestFixed.item.title ?? null,
          price: round2(lowestFixed.price),
          itemId: lowestFixed.item.itemId ?? null,
          url: lowestFixed.item.itemWebUrl ?? null,
          buyingOptions: lowestFixed.item.buyingOptions ?? [],
          itemEndDate: lowestFixed.item.itemEndDate ?? null,
        }
      : null,
  };
}

async function main() {
  const pool = loadPool();
  if (process.argv.includes("--list-queries")) {
    for (const p of pool) console.log(`${p.slug}\t${p.query}`);
    console.log(`# ${pool.length} species`);
    return;
  }

  const appId = process.env.EBAY_APP_ID;
  const certId = process.env.EBAY_CERT_ID;
  if (!appId || !certId) {
    console.error(
      "error: EBAY_APP_ID and EBAY_CERT_ID env vars are required " +
        "(GitHub Actions secrets). Refusing to run without credentials.",
    );
    process.exit(1);
  }

  const token = await getToken(appId, certId);
  const species = {};
  for (const entry of pool) {
    species[entry.slug] = await sampleSpecies(token, entry);
    const s = species[entry.slug];
    console.log(`${entry.slug}: total=${s.total} kept=${s.kept} low=${s.low} median=${s.median} high=${s.high}`);
    await new Promise((r) => setTimeout(r, 300)); // stay well under rate limits
  }

  const now = new Date();
  const snapshot = {
    date: now.toISOString().slice(0, 10),
    sampledAt: now.toISOString(),
    source: "eBay Browse API item_summary/search, EBAY_US, limit=50, asking USD, pollution titles excluded",
    species,
  };

  const store = existsSync(OUT)
    ? JSON.parse(readFileSync(OUT, "utf8"))
    : { snapshots: [] };
  // Replace same-date entry (idempotent re-runs), otherwise append.
  store.snapshots = store.snapshots.filter((s) => s.date !== snapshot.date);
  store.snapshots.push(snapshot);
  store.snapshots.sort((a, b) => a.date.localeCompare(b.date));
  writeFileSync(OUT, JSON.stringify(store, null, 2) + "\n");
  console.log(`wrote ${OUT}: ${store.snapshots.length} snapshot(s), latest ${snapshot.date}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch((err) => {
    console.error(`error: ${err.message}`);
    process.exit(1);
  });
}
