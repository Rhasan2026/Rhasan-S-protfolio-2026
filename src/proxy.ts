import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/session";
import { SITE_URL } from "@/lib/site";

/**
 * Edge proxy (Next.js 16 convention, replaces middleware):
 *  0. Host canonicalization: alias hosts (the workers.dev mirror and the
 *     www subdomain) 308-redirect to the canonical domain
 *     (https://rhasan.codernesthq.online, SITE_URL) preserving path+query,
 *     so the free lifetime domain is the only indexed host. Runs first
 *     so no alias-host response can diverge.
 *  1. Legacy/blueprint URL redirects: older planned routes (/pricing,
 *     /resources, /contact, /services/<topic>) permanently (308) map to
 *     the real pages that cover them, so shared/bookmarked blueprint
 *     URLs and AI-engine citations land on live content instead of 404.
 *  2. Optimistic /admin/* guard: unauthenticated requests redirect to
 *     /admin/login. Defense in depth only: admin pages/actions re-verify
 *     the session server-side via requireAdmin() (src/lib/auth.ts).
 */
const CANONICAL_HOST = new URL(SITE_URL).hostname;
const ALIAS_HOSTS = new Set([
  "rhasanstudio.rakibul-kimi-batch.workers.dev",
  "www.rhasan.codernesthq.online",
]);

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

  // 0. Canonical host enforcement (alias hosts → main domain, 308).
  const host = request.nextUrl.hostname.toLowerCase();
  if (host !== CANONICAL_HOST && ALIAS_HOSTS.has(host)) {
    const url = request.nextUrl.clone();
    url.protocol = "https";
    url.hostname = CANONICAL_HOST;
    return NextResponse.redirect(url, 308);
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
