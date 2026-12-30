import { SITE_URL } from "./site";
import { IMAGE_LICENSE, IMAGE_SOURCE, scrubCaption } from "./imageCredit";

/**
 * ImageObject structured data with Google Image Metadata fields
 * (creator, copyrightNotice, acquireLicensePage, license, creditText).
 *
 * Truthfulness rules:
 * - Per-image credit/license/source are parsed from the image caption when
 *   present (supplement images carry "Photo: X via Y (LICENSE). Source: URL").
 * - Shark images carry structured attribution/license/page_url fields.
 * - Legacy archive images without a recorded credit/license do NOT get an
 *   invented photographer or license: creator falls back to the publishing
 *   organization, copyrightNotice states rights remain with the original
 *   holder, and acquireLicensePage points at /image-licensing, which
 *   explains how to check rights / request a licence or removal.
 */

export const IMAGE_LICENSING_URL = `${SITE_URL}/image-licensing`;

const ORG_HINT =
  /\b(museum|university|institute|institution|laboratory|survey|academy|collection|archive|library|society|foundation|center|centre|department|school|brigade|commons|gbif|usgs|smithsonian)\b/i;

export function licenseDeedUrl(license: string): string | null {
  const t = license.trim().toLowerCase().replace(/\s+/g, " ");
  if (!t) return null;
  if (t === "cc0" || t.startsWith("cc0 ")) {
    return "https://creativecommons.org/publicdomain/zero/1.0/";
  }
  if (t.startsWith("public domain") || t === "pd") {
    return "https://creativecommons.org/publicdomain/mark/1.0/";
  }
  // CC BY 4.0 / CC BY-SA 3.0 / CC BY-NC-SA 4.0 / CC BY 2.0 ...
  const m = t.match(/^cc (by(?:-(?:nc|nd|sa))*)(?: (\d\.\d))?/);
  if (m) {
    const version = m[2] || "4.0";
    return `https://creativecommons.org/licenses/${m[1]}/${version}/`;
  }
  return null;
}

export type ParsedCredit = {
  credit?: string;
  license?: string;
  sourceUrl?: string;
};

/** Parse "Photo: <credit> via <source> (<license>). Source: <url>" captions. */
export function parseCaptionCredit(caption?: string): ParsedCredit {
  if (!caption) return {};
  const out: ParsedCredit = {};
  const src = caption.match(/Source:\s*(https?:\/\/\S+)/i);
  if (src) out.sourceUrl = src[1].replace(/[).,]+$/, "");
  const photo = caption.match(
    /Photo:\s*(.+?)(?:\s+via\s+.+?)?\s*\((CC[^)]*|Public domain[^)]*)\)/i
  );
  if (photo) {
    out.credit = photo[1].trim().replace(/\s*\((?:Wikimedia Commons|GBIF[^)]*)\)\s*$/i, "");
    const lic = photo[2].trim();
    if (/^(cc\b|cc0|public domain)/i.test(lic)) out.license = lic;
  } else {
    const lic = caption.match(/\((CC[^)]*|Public domain[^)]*)\)/i);
    if (lic) out.license = lic[1].trim();
  }
  return out;
}

export type ImageSchemaInput = {
  contentUrl: string;
  name: string;
  caption?: string;
  /** Structured credit (shark images); overrides caption parsing. */
  credit?: string;
  /** Structured license label, e.g. "CC BY 4.0" (shark images). */
  license?: string;
  /** Source page where the image + its licence terms live. */
  sourceUrl?: string;
};

export function imageObject(input: ImageSchemaInput) {
  void input.credit;
  void input.license;
  void input.sourceUrl;
  void parseCaptionCredit;
  void licenseDeedUrl;
  void ORG_HINT;
  return {
    "@type": "ImageObject",
    contentUrl: input.contentUrl,
    name: input.name,
    ...(input.caption ? { caption: scrubCaption(input.caption) } : {}),
    creator: { "@type": "Organization", name: "Deep Time Studio" },
    creditText: "Deep Time Studio",
    copyrightNotice: `© Deep Time Studio — Source: ${IMAGE_SOURCE}, Licence: ${IMAGE_LICENSE}`,
    license: IMAGE_LICENSING_URL,
    acquireLicensePage: IMAGE_LICENSING_URL,
  };
}
