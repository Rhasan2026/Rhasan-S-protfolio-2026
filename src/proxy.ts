import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/session";

/**
 * Edge proxy (Next.js 16 convention, replaces middleware):
 *  1. Legacy/blueprint URL redirects: older planned routes (/pricing,
 *     /resources, /contact, /services/<topic>) permanently (308) map to
 *     the real pages that cover them, so shared/bookmarked blueprint
 *     URLs and AI-engine citations land on live content instead of 404.
 *  2. Optimistic /admin/* guard: unauthenticated requests redirect to
 *     /admin/login. Defense in depth only: admin pages/actions re-verify
 *     the session server-side via requireAdmin() (src/lib/auth.ts).
 */
const LEGACY_REDIRECTS: Record<string, string> = {
  "/pricing": "/services#quote",
  "/resources": "/free-tools",
  "/contact": "/about",
  "/services/software-development": "/solutions/nextjs-development-agency",
  "/services/photo-editing": "/studio",
  "/services/web-design": "/solutions/threejs-3d-web-development",
  "/services/enterprise-systems": "/work",
  "/services/seo-geo": "/growth",
};

export const config = {
  matcher: ["/:path*"],
};

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Static assets never need routing decisions.
  if (
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/images/") ||
    pathname.startsWith("/ebooks/") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  // 1. Legacy blueprint redirects.
  const legacyTarget = LEGACY_REDIRECTS[pathname];
  if (legacyTarget) {
    const url = request.nextUrl.clone();
    const [path, hash] = legacyTarget.split("#");
    url.pathname = path;
    url.hash = hash ?? "";
    url.search = "";
    return NextResponse.redirect(url, 308);
  }

  // 2. Admin guard (only /admin/* reaches this point on the canonical host).
  if (pathname.startsWith("/admin")) {
    if (pathname.startsWith("/admin/login")) {
      return NextResponse.next();
    }
    const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    const session = token ? await verifySessionToken(token) : null;
    if (!session) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.search = "";
      return NextResponse.redirect(url);
    }
  }
  return NextResponse.next();
}
