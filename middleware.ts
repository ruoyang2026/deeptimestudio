import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Block the stealth crawler that forges an aocr.org referrer
// (Bytespider-stack fingerprint; see tin.computer/blog/aocr-org-referrer-bot).
// It swept ~105 brachiopod family pages x3 on 2026-12-23 with rotating
// proxy IPs, so IP rules do not work; the forged referrer never varies.
// No legitimate visitor arrives from aocr.org, and search engines
// (Googlebot/Bingbot) send no such referrer, so this cannot hurt indexing.
//
// URL hygiene (GSC 2026-12-25/28: 99 "Duplicate without user-selected
// canonical", all parameter URLs — 43 on the homepage, 44 on archives,
// 12 on /discovery). Canonicals are already correct on every indexable
// page; these redirects stop the duplicate URLs being served at all:
//  - Old homepage filter URLs (/?order=…&age=… from when the homepage
//    was the trilobite archive) 308 to the archive with filters kept.
//  - Tracking parameters (utm_*, fbclid, gclid) are stripped with a
//    308 to the clean URL. Archive filter params (q/order/age/page/
//    tier/group) are functional and stay; their canonical points at
//    the clean archive URL.
const TRACKING_PARAMS = ["fbclid", "gclid", "msclkid", "mc_cid", "mc_eid"];

export function middleware(request: NextRequest) {
  const referer = request.headers.get("referer") ?? "";
  if (referer.includes("aocr.org")) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  const url = request.nextUrl;

  if (
    url.pathname === "/" &&
    (url.searchParams.has("order") ||
      url.searchParams.has("age") ||
      url.searchParams.has("q"))
  ) {
    const dest = url.clone();
    dest.pathname = "/archive/trilobites";
    return NextResponse.redirect(dest, 308);
  }

  const tracking = [...url.searchParams.keys()].filter(
    (k) => k.startsWith("utm_") || TRACKING_PARAMS.includes(k)
  );
  if (tracking.length > 0) {
    const dest = url.clone();
    for (const k of tracking) dest.searchParams.delete(k);
    return NextResponse.redirect(dest, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
