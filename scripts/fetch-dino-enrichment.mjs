#!/usr/bin/env node
// Fetch dinosaur detail-page enrichment (P1, 2026-12-28):
//   PBDB (CC BY 4.0): classification ladder, named-by attribution,
//     occurrence count, top formations, occurrence coordinates (map).
//   Wikidata (CC0): mass / height / length estimates, taxon author + year.
// Missing values stay missing — the page omits them, never invents.
// Output: data/dinosaurs/enrichment.json keyed by slug.
// Usage: node scripts/fetch-dino-enrichment.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const species = JSON.parse(
  readFileSync(join(ROOT, "data/dinosaurs/species.json"), "utf8"),
).species;
const OUT = join(ROOT, "data/dinosaurs/enrichment.json");
const UA = { "User-Agent": "DeepTimeStudio/1.0 (deep-time-studio.com) enrichment fetch" };

// Archive display name -> taxon name used by PBDB / Wikidata P225.
const TAXON_NAME = {
  mosasaur: "Mosasauridae",
  titanosaur: "Titanosauria",
  sauropod: "Sauropoda",
  hadrosaur: "Hadrosauridae",
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url) {
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  return res.json();
}

async function pbdbTaxon(name) {
  const url =
    "https://paleobiodb.org/data1.2/taxa/single.json?" +
    new URLSearchParams({ name, show: "attr,class,app" });
  const json = await getJson(url);
  return json.records?.[0] ?? null;
}

async function pbdbOccs(name) {
  const url =
    "https://paleobiodb.org/data1.2/occs/list.json?" +
    new URLSearchParams({
      base_name: name,
      show: "coords,strat,loc",
      limit: "600",
    });
  const json = await getJson(url);
  return json.records ?? [];
}

async function wikidata(names) {
  // One SPARQL query for all taxa, matched on taxon name (P225) exactly.
  const values = names.map((n) => `"${n}"`).join(" ");
  const query = `
    SELECT ?taxonName ?mass ?massUnit ?height ?heightUnit ?length ?lengthUnit
           ?authorLabel ?year WHERE {
      VALUES ?taxonName { ${values} }
      ?item wdt:P225 ?taxonName.
      OPTIONAL { ?item p:P2067/psv:P2067 [ wikibase:quantityAmount ?mass; wikibase:quantityUnit ?massUnit ] }
      OPTIONAL { ?item p:P2048/psv:P2048 [ wikibase:quantityAmount ?height; wikibase:quantityUnit ?heightUnit ] }
      OPTIONAL { ?item p:P2043/psv:P2043 [ wikibase:quantityAmount ?length; wikibase:quantityUnit ?lengthUnit ] }
      OPTIONAL { ?item wdt:P405 ?author. }
      OPTIONAL { ?item wdt:P574 ?year. }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }`;
  const url =
    "https://query.wikidata.org/sparql?" +
    new URLSearchParams({ format: "json", query });
  const json = await getJson(url);
  const byName = new Map();
  const unitFactor = (unit, kind) => {
    // Normalize to kg / m. Unknown units are dropped, not guessed.
    if (kind === "mass") {
      if (unit.endsWith("/Q11570")) return 1; // kilogram
      if (unit.endsWith("/Q191118")) return 1000; // tonne
      if (unit.endsWith("/Q100995")) return 0.453592; // pound
      return null;
    }
    if (unit.endsWith("/Q11573")) return 1; // metre
    if (unit.endsWith("/Q174728")) return 0.01; // centimetre
    if (unit.endsWith("/Q3710")) return 0.3048; // foot
    return null;
  };
  for (const b of json.results.bindings) {
    const name = b.taxonName.value;
    if (!byName.has(name)) byName.set(name, { massKg: [], heightM: [], lengthM: [], authors: new Set(), years: new Set() });
    const e = byName.get(name);
    for (const [field, valKey, unitKey, kind] of [
      ["massKg", "mass", "massUnit", "mass"],
      ["heightM", "height", "heightUnit", "len"],
      ["lengthM", "length", "lengthUnit", "len"],
    ]) {
      if (!b[valKey] || !b[unitKey]) continue;
      const f = unitFactor(b[unitKey].value, kind);
      const v = Number(b[valKey].value);
      if (f !== null && Number.isFinite(v) && v > 0) e[field].push(v * f);
    }
    if (b.authorLabel) e.authors.add(b.authorLabel.value);
    if (b.year) e.years.add(Number(b.year.value.slice(0, 4)));
  }
  const range = (arr) =>
    arr.length ? [Math.min(...arr), Math.max(...arr)] : null;
  const out = new Map();
  for (const [name, e] of byName) {
    out.set(name, {
      massKg: range(e.massKg),
      heightM: range(e.heightM),
      lengthM: range(e.lengthM),
      authors: [...e.authors],
      years: [...e.years].filter(Number.isFinite),
    });
  }
  return out;
}

async function main() {
  const names = species.map((s) => TAXON_NAME[s.slug] ?? s.name);
  console.log("fetching Wikidata…");
  const wd = await wikidata([...new Set(names)]);
  console.log(`wikidata taxa matched: ${wd.size}`);

  const enrichment = {};
  for (const s of species) {
    const name = TAXON_NAME[s.slug] ?? s.name;
    const entry = { taxonName: name };
    try {
      const t = await pbdbTaxon(name);
      if (t) {
        entry.pbdb = {
          id: t.oid,
          attribution: t.att ?? null, // e.g. "Osborn 1905"
          occurrences: t.noc ?? null,
          classification: [
            t.kgl, t.phl, t.cll,
            t.odl && t.odl !== "NO_ORDER_SPECIFIED" ? t.odl : null,
            t.fml, t.gnl,
          ].filter(Boolean),
          firstAgeMa: t.fea ?? null,
          lastAgeMa: t.lla ?? null,
        };
      }
    } catch (err) {
      console.error(`pbdb taxon ${name}: ${err.message}`);
    }
    await sleep(120);
    try {
      const occs = await pbdbOccs(name);
      const coords = [];
      const formations = new Map();
      const countries = new Map();
      for (const o of occs) {
        const lng = Number(o.lng), lat = Number(o.lat);
        if (Number.isFinite(lng) && Number.isFinite(lat)) coords.push([lng, lat]);
        if (o.sfm) formations.set(o.sfm, (formations.get(o.sfm) ?? 0) + 1);
        if (o.cc2) countries.set(o.cc2, (countries.get(o.cc2) ?? 0) + 1);
      }
      entry.occurrences = {
        sampled: occs.length,
        coords: coords.slice(0, 300),
        formations: [...formations.entries()]
          .sort((a, b) => b[1] - a[1]).slice(0, 5)
          .map(([formation, count]) => ({ formation, count })),
        countries: [...countries.entries()]
          .sort((a, b) => b[1] - a[1]).slice(0, 6)
          .map(([code, count]) => ({ code, count })),
      };
    } catch (err) {
      console.error(`pbdb occs ${name}: ${err.message}`);
    }
    const w = wd.get(name);
    if (w) entry.wikidata = w;
    enrichment[s.slug] = entry;
    console.log(`${s.slug}: pbdb=${!!entry.pbdb} occ=${entry.occurrences?.sampled ?? "-"} coords=${entry.occurrences?.coords.length ?? 0} wd=${!!w}`);
    await sleep(120);
  }

  const store = {
    fetchedAt: new Date().toISOString(),
    sources: {
      pbdb: "Paleobiology Database (paleobiodb.org), CC BY 4.0",
      wikidata: "Wikidata (wikidata.org), CC0; mass/height/length are published estimates and vary by study",
    },
    taxa: enrichment,
  };
  writeFileSync(OUT, JSON.stringify(store, null, 1) + "\n");
  console.log(`wrote ${OUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
