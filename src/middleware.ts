import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Production apex host — Traefik/proxy misconfig can make only one vhost emit mixed-content HTML; redirect unifies on www. */
const APEX = "versatileaisolutions.com";
const CANONICAL_WWW = "www.versatileaisolutions.com";

export function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0]?.toLowerCase();
  if (!host) return NextResponse.next();

  if (process.env.NODE_ENV === "development" && (host === "localhost" || host === "127.0.0.1")) {
    return NextResponse.next();
  }

  if (host.endsWith(".vercel.app")) {
    return NextResponse.next();
  }

  if (host === APEX) {
    const url = request.nextUrl.clone();
    url.hostname = CANONICAL_WWW;
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
