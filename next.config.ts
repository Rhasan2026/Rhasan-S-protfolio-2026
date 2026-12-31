import type { NextConfig } from "next";

/**
 * Security headers (Security Reviewer finding #2).
 * CSP notes: Next.js requires inline scripts/styles for hydration and
 * Tailwind-injected styles, so those stay 'unsafe-inline' here; 'unsafe-eval'
 * is limited to development (Turbopack HMR). Tighten to nonce-based CSP when
 * a middleware-driven nonce pipeline is added.
 */
const isDev = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "frame-src 'self' https://www.google.com https://maps.google.com",
  "font-src 'self' data:",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  // Production builds already run on Turbopack (Next 16 default, made
  // explicit in package.json scripts). Strip console noise in prod
  // while keeping server-side error/warn logging intact.
  compiler: {
    removeConsole: { exclude: ["error", "warn"] },
  },
  experimental: {
    optimizePackageImports: ["framer-motion", "lucide-react"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
  },
  cacheComponents: true,
  partialPrefetching: true,
  // The dev-tools indicator lives bottom-left — exactly where the SkyConsole
  // floats — so reposition it top-right to keep both reachable in dev.
  devIndicators: { position: "top-right" },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          // AI-use signal: appear in search and real-time AI answers,
          // but do not grant training rights over site content.
          { key: "Content-Signal", value: "ai-train=no, search=yes, ai-input=yes" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          // Force HTTPS for a year (browsers ignore this over plain http,
          // e.g. localhost dev). No `preload`: that directive is a one-way
          // commitment and should only be added deliberately for the domain.
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
        ],
      },
      {
        // Authenticated pages must never sit in a shared/browser cache.
        source: "/admin/:path*",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
    ];
  },
};

export default nextConfig;
