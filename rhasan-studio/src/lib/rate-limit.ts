import { headers } from "next/headers";

/**
 * In-memory sliding-window rate limiter (per IP + bucket).
 * Production note: swap the Map for Upstash Redis / @upstash/ratelimit when
 * scaling beyond a single server instance — the call-sites stay identical.
 */

type Window = { hits: number[] };

const buckets = new Map<string, Window>();

/** Periodically drop stale buckets so the map cannot grow unbounded. */
const SWEEP_INTERVAL_MS = 5 * 60 * 1000;
let lastSweep = Date.now();

function sweep(now: number) {
  if (now - lastSweep < SWEEP_INTERVAL_MS) return;
  lastSweep = now;
  for (const [key, win] of buckets) {
    if (win.hits.length === 0 || now - win.hits[win.hits.length - 1] > SWEEP_INTERVAL_MS) {
      buckets.delete(key);
    }
  }
}

export function getClientIp(hdrs: Awaited<ReturnType<typeof headers>>): string {
  // Prefer proxy-set headers that clients cannot override. The
  // platform/CDN (e.g. Cloudflare or the sandbox gateway) sets these
  // after stripping any client-supplied value.
  const trusted =
    hdrs.get("cf-connecting-ip") ?? hdrs.get("x-real-ip");
  if (trusted) return trusted.trim();
  // Fallback: x-forwarded-for. Take the RIGHTMOST entry — the hop added
  // by our own proxy is the only one a client cannot spoof (left entries
  // are attacker-controlled and would defeat every rate limit).
  const fwd = hdrs.get("x-forwarded-for");
  if (fwd) {
    const hops = fwd.split(",").map((h) => h.trim()).filter(Boolean);
    if (hops.length > 0) return hops[hops.length - 1];
  }
  return "unknown";
}

/**
 * Returns true when the action is allowed. `limit` hits per `windowMs` per key.
 */
export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  sweep(now);

  const win = buckets.get(key) ?? { hits: [] };
  win.hits = win.hits.filter((t) => now - t < windowMs);
  if (win.hits.length >= limit) {
    buckets.set(key, win);
    return false;
  }
  win.hits.push(now);
  buckets.set(key, win);
  return true;
}

/** Convenience wrapper for server actions: rate-limit by client IP. */
export async function rateLimitByIp(
  bucket: string,
  limit: number,
  windowMs: number
): Promise<boolean> {
  let ip = "unknown";
  try {
    const hdrs = await headers();
    ip = getClientIp(hdrs);
  } catch {
    // Called outside a request scope (e.g. tests / background jobs) —
    // rate limiting is not applicable, but keep the call site working.
    ip = "unknown";
  }
  return rateLimit(`${bucket}:${ip}`, limit, windowMs);
}
