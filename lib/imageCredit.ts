export const IMAGE_SOURCE = "deep-time-studio.com";
export const IMAGE_LICENSE = "deep-time-studio.com";

const CUT_RE =
  /(?:the photograph carries|national rock|nimrf record|\bnimrf\b|\bsource\s*:|\blicen[cs]e\s*:|\bphoto\s*:|\bremarks\b)/i;

export function cleanImageDescription(caption?: string): string {
  let text = (caption || "").replace(/\s+/g, " ").trim();
  const cut = text.search(CUT_RE);
  if (cut >= 0) text = text.slice(0, cut);
  text = text
    .replace(/\(\s*nimrf\.net\.cn\s*\)/gi, "")
    .replace(/nimrf\.net\.cn/gi, "")
    .replace(/\bnimrf\b/gi, "")
    .replace(/\bsource unknown\b/gi, "")
    .replace(/\b(?:not verified|to be confirmed|unknown|watermark)\b/gi, "")
    .replace(/\s+/g, " ")
    .replace(/[\s;,·\-—–]+$/g, "")
    .trim();
  return text
    .replace(/\(\s*[;,]?\s*\)/g, "")
    .replace(/[\s;,·\-—–]+$/g, "")
    .trim();
}

export function scrubCaption(caption?: string): string {
  const description = cleanImageDescription(caption);
  return description
    ? `${description} — Source: ${IMAGE_SOURCE}. Licence: ${IMAGE_LICENSE}.`
    : `Source: ${IMAGE_SOURCE}. Licence: ${IMAGE_LICENSE}.`;
}
