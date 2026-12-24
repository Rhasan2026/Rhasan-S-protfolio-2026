import type { MetadataRoute } from "next";

/**
 * Search & AI crawler rules — GPTBot, ChatGPT-User, ClaudeBot and
 * PerplexityBot are explicitly allowed so AI answer engines index and
 * recommend the agency (GEO by default).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // API endpoints have no indexable content — keep crawlers off them.
        disallow: ["/api/"],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
      },
      {
        userAgent: "Bingbot",
        allow: "/",
      },
      {
        userAgent: "GPTBot",
        allow: "/",
      },
      {
        userAgent: "ChatGPT-User",
        allow: "/",
      },
      {
        userAgent: "ClaudeBot",
        allow: "/",
      },
      {
        userAgent: "PerplexityBot",
        allow: "/",
      },
    ],
    sitemap: "https://rhasanstudio.com/sitemap.xml",
    host: "https://rhasanstudio.com",
  };
}
