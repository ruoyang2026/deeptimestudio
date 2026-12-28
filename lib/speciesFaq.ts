// Shared species-page FAQ (2026-12-28, task C): question-style Q&A for
// trilobite / ammonite / brachiopod / shark-tooth pages, following the
// dinosaur pattern in app/components/DinoSections.tsx (dinoFaq).
// Every answer is built only from the taxon's own archive record and the
// weekly eBay snapshot. Missing / "Not verified" fields are stated as
// missing, never filled in; unsampled taxa get no invented price, and
// known zero-listing taxa say so plainly.
import { sampledPrice, SNAPSHOT_DATE } from "./toolsDemo";
import { LATEST_SNAPSHOT } from "./ebaySnapshot";
import { ZERO_LISTED_GENERA } from "./speciesSeo";

export type FaqItem = { q: string; a: string };

export type SpeciesFaqInput = {
  slug: string;
  name: string;
  /** "trilobite" | "ammonite" | "brachiopod" | "fossil shark tooth" */
  groupLabel: string;
  /** Noun in the worth question: "fossil" or "tooth". */
  itemNoun: "fossil" | "tooth";
  age?: string;
  /** PBDB first–last appearance in Ma (shark teeth). */
  ageMa?: (number | null)[];
  distribution?: string;
  classification?: string;
  diagnosis?: string;
  /** Trilobite fallback morphology text when diagnosis is absent. */
  characters?: string;
  photoCount: number;
  // Shark-tooth extras (diagnosis/distribution are unverified archive-wide,
  // so identification answers use labels + occurrence counts instead).
  commonName?: string;
  synonyms?: string[];
  extant?: boolean;
  pbdbOccurrences?: number | null;
};

function clean(value: string | undefined | null): string {
  const v = (value || "").trim().replace(/\s+/g, " ");
  if (!v) return "";
  if (/^not verified$/i.test(v)) return "";
  if (/^locality not recorded$/i.test(v)) return "";
  return v;
}

function article(name: string): string {
  return /^[aeiou]/i.test(name) ? "an" : "a";
}

/** Ensure an excerpted field ends as a sentence. */
function sentence(text: string): string {
  const t = text.trim().replace(/[;,]+$/, "");
  return /[.!?…]$/.test(t) ? t : `${t}.`;
}

/** First sentences of a long field, capped; never mid-word. */
function excerpt(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const sentence = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("; "));
  if (sentence > max * 0.45) return cut.slice(0, sentence + 1).trim();
  const space = cut.lastIndexOf(" ");
  return `${cut.slice(0, space > 0 ? space : max).trimEnd()}…`;
}

function whenAnswer(t: SpeciesFaqInput): string {
  const age = clean(t.age);
  const ma =
    t.ageMa && t.ageMa[0] != null && t.ageMa[1] != null
      ? ` (${t.ageMa[0]}–${t.ageMa[1]} million years ago, PBDB first–last appearance)`
      : "";
  if (t.extant) {
    return age
      ? `${t.name} is still living today; its fossil teeth are recorded from the ${age}${ma}.`
      : `${t.name} is still living today, and its teeth also occur as fossils.`;
  }
  if (age) return `Our archive records ${t.name} from the ${excerpt(age, 160)}${ma}.`;
  const classification = clean(t.classification);
  return classification && !/not verified/i.test(classification)
    ? `The age of ${t.name} is not verified in our archive yet. Its recorded classification is ${classification}.`
    : `The age of ${t.name} is not verified in our archive yet, so we do not publish a date range for it rather than guess.`;
}

function whereAnswer(t: SpeciesFaqInput): string {
  const distribution = clean(t.distribution);
  if (distribution) {
    return sentence(`${t.name} fossils are recorded from ${excerpt(distribution, 240)}`);
  }
  const occ =
    t.pbdbOccurrences != null
      ? ` The Paleobiology Database records ${t.pbdbOccurrences.toLocaleString()} fossil occurrences of it.`
      : "";
  return `Our archive does not record a verified locality for ${t.name} yet, so treat any locality on a listing as the seller's claim to cross-check.${occ}`;
}

function lookAnswer(t: SpeciesFaqInput): string {
  const diagnosis = clean(t.diagnosis) || clean(t.characters);
  if (diagnosis) {
    return `Key features recorded for ${t.name}: ${sentence(excerpt(diagnosis, 320))} Compare the ${t.photoCount} specimen photo${t.photoCount === 1 ? "" : "s"} on this page before buying.`;
  }
  if (t.itemNoun === "tooth") {
    // Shark archive: no verified per-taxon diagnosis yet — identify by
    // label, synonyms and the specimen photos, never invented morphology.
    const labels = [
      t.commonName ? `the ${t.commonName}` : "",
      t.synonyms?.length ? `also sold as ${t.synonyms.join(", ")}` : "",
    ]
      .filter(Boolean)
      .join(", ");
    return `${t.name}${labels ? ` (${labels})` : ""} has no verified tooth diagnosis in our archive yet. Compare crown and root shape against the ${t.photoCount} specimen photo${t.photoCount === 1 ? "" : "s"} on this page, and check which name a listing uses — the same tooth is often sold under an older label.`;
  }
  const classification = clean(t.classification);
  const placed =
    classification && !/not verified/i.test(classification)
      ? ` It is classified as ${classification}.`
      : "";
  return `No verified diagnosis for ${t.name} is recorded in our archive yet.${placed} Use the ${t.photoCount} specimen photo${t.photoCount === 1 ? "" : "s"} on this page as the visual reference.`;
}

function worthAnswer(t: SpeciesFaqInput): string {
  const sampled = sampledPrice(t.slug, t.name);
  if (sampled && sampled.listed > 0) {
    const low =
      sampled.low !== null
        ? `, with verified fixed-price listings from $${sampled.low.toLocaleString()}`
        : "";
    return `In our ${SNAPSHOT_DATE ?? "latest"} eBay sample, ${sampled.listed.toLocaleString()} ${t.name} ${t.itemNoun} listings were live at a typical (median) asking price of about $${sampled.typical.toLocaleString()}${low}. Asking prices are not sold prices — size, completeness and restoration move individual specimens well above or below the median.`;
  }
  // Snapshot knows the taxon but found nothing (median is null then, so
  // sampledPrice alone cannot distinguish zero-listed from unsampled).
  const raw = LATEST_SNAPSHOT?.species[t.slug];
  if (raw && raw.total === 0) {
    return `No ${t.name} ${t.itemNoun} listings were found on eBay in our ${SNAPSHOT_DATE ?? "latest"} sample, so there is no reliable market price to quote. It is not part of the regular fossil trade.`;
  }
  const genus = t.slug.split("-")[0]?.toLowerCase() || "";
  if (ZERO_LISTED_GENERA.includes(genus)) {
    return `No ${t.name} ${t.itemNoun} listings were found on eBay in our 2026-12-25 check, so there is no reliable market price to quote. It is not part of the regular fossil trade — a listing under this name deserves extra scrutiny.`;
  }
  return `${t.name} is not in our weekly eBay price sample yet, so we do not publish a typical price for it rather than guess. Check live listings and compare size, completeness and restoration before treating any asking price as the market rate.`;
}

export function speciesFaq(
  t: SpeciesFaqInput,
  opts?: { omit?: ("when" | "where" | "look" | "worth")[] },
): FaqItem[] {
  const omit = new Set(opts?.omit ?? []);
  const faq: FaqItem[] = [];
  if (!omit.has("when")) faq.push({ q: `When did ${t.name} live?`, a: whenAnswer(t) });
  if (!omit.has("where"))
    faq.push({
      q:
        t.itemNoun === "tooth"
          ? `Where are ${t.name} teeth found?`
          : `Where are ${t.name} fossils found?`,
      a: whereAnswer(t),
    });
  if (!omit.has("look"))
    faq.push({
      q:
        t.itemNoun === "tooth"
          ? `How do I identify ${article(t.name)} ${t.name} tooth?`
          : `What did ${t.name} look like?`,
      a: lookAnswer(t),
    });
  if (!omit.has("worth"))
    faq.push({
      q: `How much is ${article(t.name)} ${t.name} ${t.itemNoun} worth?`,
      a: worthAnswer(t),
    });
  return faq;
}

export function faqPageSchema(faq: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
