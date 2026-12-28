// Differentiated species-page meta descriptions (2026-12-26).
// Built only from fields recorded for the taxon (period/age, distribution,
// classification, photo count) so every page reads differently; missing or
// "Not verified" fields are omitted, never invented. Target 140-160 chars
// with a single shopping-intent tail, no keyword stuffing.

function clean(value: string | undefined | null): string {
  const v = (value || "").trim().replace(/\s+/g, " ");
  if (!v) return "";
  if (/^not verified$/i.test(v)) return "";
  if (/^locality not recorded$/i.test(v)) return "";
  return v;
}

/** First region of a distribution string, capped so descriptions stay short. */
function shortRegion(distribution: string): string {
  const first = distribution.split(/[;,]/)[0]?.trim() || "";
  return first.length <= 42 ? first : "";
}

export type SpeciesDescriptionInput = {
  name: string;
  /** e.g. "trilobite", "ammonite", "brachiopod", "fossil shark tooth" */
  groupLabel: string;
  /** Geological period or age text, e.g. "Cambrian" / "Miocene" */
  period?: string;
  distribution?: string;
  /** Order / family / genus line used only when the text runs short. */
  classification?: string;
  photoCount: number;
  /** Shopping tail, e.g. "See Elrathia kingii fossils for sale on eBay."
   *  Empty for known zero-listing taxa (no button, no shopping promise). */
  tail: string;
  /** Extra recorded fact always included when it fits (e.g. shark age range). */
  extra?: string;
};

export function speciesDescription(input: SpeciesDescriptionInput): string {
  const period = clean(input.period);
  const region = shortRegion(clean(input.distribution));
  const article = /^[aeiou]/i.test(period || input.groupLabel) ? "an" : "a";

  let lead = period
    ? `${input.name} is ${article} ${period} ${input.groupLabel}`
    : `${input.name} is ${article} ${input.groupLabel}${input.groupLabel.includes("fossil") ? "" : " fossil"}`;
  if (region) lead += ` recorded from ${region}`;
  lead += ".";

  const photos =
    input.photoCount > 0
      ? `${input.photoCount} specimen photo${input.photoCount === 1 ? "" : "s"}, age and distribution.`
      : "Age and distribution.";

  const extra = clean(input.extra);
  let text = [lead, extra ? `${extra}.` : "", photos, input.tail].filter(Boolean).join(" ");
  if (text.length > 165 && extra) text = [lead, photos, input.tail].filter(Boolean).join(" ");

  // Pad short descriptions with the recorded classification (unique per taxon).
  const classification = clean(input.classification);
  if (text.length < 140 && classification) {
    const segments = classification.split("/").map((x) => x.trim()).filter(Boolean);
    const candidates = segments.map((_, i) => segments.slice(0, i + 1).join(" / "));
    for (const candidate of [...candidates].reverse()) {
      if (!candidate) continue;
      const withClass = [lead, `${candidate}.`, photos, input.tail].filter(Boolean).join(" ");
      if (withClass.length <= 165) { text = withClass; break; }
    }
  }

  if (text.length <= 165) return text;
  // Overlong (long name/region): drop the photo sentence, keep lead + tail.
  const shorter = [lead, input.tail].filter(Boolean).join(" ");
  if (shorter.length <= 165) return shorter;
  const cut = shorter.slice(0, 162);
  const space = cut.lastIndexOf(" ");
  return `${cut.slice(0, space > 0 ? space : 162).trimEnd()}…`;
}

export const ZERO_LISTED_GENERA = ["kootenia", "helicoprion", "terataspis"];

/** Shopping tail for a species page; empty when the genus is known to have
 *  zero eBay listings (sampled 2026-12-25), matching the missing button. */
export function shoppingTail(slug: string, name: string, shark = false): string {
  if (ZERO_LISTED_GENERA.includes(slug.split("-")[0]?.toLowerCase() || "")) return "";
  return shark
    ? `See ${name} teeth for sale on eBay.`
    : `See ${name} fossils for sale on eBay.`;
}

/** Hand-written title/description overrides for pages already earning
 *  search impressions (SEO攻坚 2026-12-28). Query term first, honest
 *  hook, facts only from the taxon's own record. */
export const SPECIES_SEO_OVERRIDES: Record<
  string,
  { title: string; description: string }
> = {
  "baculites-grandis": {
    title:
      "Baculites grandis — Straight Ammonite Fossil, Photos & Price | Deep Time Studio",
    description:
      "Baculites grandis is a straight-shelled Late Cretaceous ammonite from the Pierre Shale of South Dakota and Colorado — an index fossil of the early Maastrichtian. Photos, ID notes and live listings.",
  },
  // Shark-tooth query cluster (GSC 2026-12-28: "extinct mako shark" 43
  // impressions, "carcharodon chubutensis" 31, "otodus angustidens" 27,
  // "angustiden shark" 25, "hastalis" top click query). Prices are the
  // 2026-12-26 eBay snapshot medians, labelled as such on the pages.
  "cosmopolitodus-hastalis": {
    title:
      "Extinct Mako Shark Tooth — Hastalis Photos, ID & Price | Deep Time Studio",
    description:
      "Cosmopolitodus hastalis, the extinct broad-tooth mako (also sold as Isurus hastalis): 10 specimen photos, how to tell its smooth blade from great white, and typical ~$48 across 69 eBay listings.",
  },
  "otodus-angustidens": {
    title:
      "Otodus Angustidens Shark Tooth — ID, Photos & Price | Deep Time Studio",
    description:
      "Otodus angustidens (Carcharocles angustidens) fossil shark tooth: 4 specimen photos, the side-cusplet ID test vs megalodon, age, and typical ~$45 across 80 eBay listings.",
  },
  "otodus-chubutensis": {
    title:
      "Carcharodon Chubutensis Tooth — Otodus Photos & Price | Deep Time Studio",
    description:
      "Otodus chubutensis, long sold as Carcharodon chubutensis: 4 specimen photos, ID vs megalodon and angustidens, age, and typical ~$50 across 64 eBay listings.",
  },
};
