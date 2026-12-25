import { describe, it, expect, afterEach, vi } from "vitest";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

afterEach(() => {
  vi.useRealTimers();
});

describe("getClientIp", () => {
  it("prefers cf-connecting-ip over x-forwarded-for", () => {
    const hdrs = new Headers({
      "cf-connecting-ip": "203.0.113.7",
      "x-forwarded-for": "198.51.100.9",
    });
    expect(getClientIp(hdrs)).toBe("203.0.113.7");
  });

  it("uses the RIGHTMOST x-forwarded-for hop (client-spoofed left entries are ignored)", () => {
    const hdrs = new Headers({ "x-forwarded-for": "6.6.6.6, 198.51.100.9, 203.0.113.7" });
    expect(getClientIp(hdrs)).toBe("203.0.113.7");
  });

  it("falls back to 'unknown' when no proxy headers exist", () => {
    expect(getClientIp(new Headers())).toBe("unknown");
  });
});

describe("rateLimit", () => {
  it("allows up to the limit, then blocks within the window", () => {
    const key = `test:${crypto.randomUUID()}`;
    expect(rateLimit(key, 2, 60_000)).toBe(true);
    expect(rateLimit(key, 2, 60_000)).toBe(true);
    expect(rateLimit(key, 2, 60_000)).toBe(false);
  });

  it("allows again after the window expires", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-25T00:00:00Z"));
    const key = `test:${crypto.randomUUID()}`;
    expect(rateLimit(key, 1, 60_000)).toBe(true);
    expect(rateLimit(key, 1, 60_000)).toBe(false);
    vi.setSystemTime(new Date("2026-12-25T00:01:01Z"));
    expect(rateLimit(key, 1, 60_000)).toBe(true);
  });

  it("tracks buckets independently", () => {
    const a = `test-a:${crypto.randomUUID()}`;
    const b = `test-b:${crypto.randomUUID()}`;
    expect(rateLimit(a, 1, 60_000)).toBe(true);
    expect(rateLimit(a, 1, 60_000)).toBe(false);
    expect(rateLimit(b, 1, 60_000)).toBe(true);
  });
});
