import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Block the stealth crawler that forges an aocr.org referrer
// (Bytespider-stack fingerprint; see tin.computer/blog/aocr-org-referrer-bot).
// It swept ~105 brachiopod family pages x3 on 2026-12-23 with rotating
// proxy IPs, so IP rules do not work; the forged referrer never varies.
// No legitimate visitor arrives from aocr.org, and search engines
// (Googlebot/Bingbot) send no such referrer, so this cannot hurt indexing.
export function middleware(request: NextRequest) {
  const referer = request.headers.get("referer") ?? "";
  if (referer.includes("aocr.org")) {
    return new NextResponse("Forbidden", { status: 403 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
