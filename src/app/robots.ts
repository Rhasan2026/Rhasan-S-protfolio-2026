import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * Search & AI crawler rules: Googlebot/Bingbot plus every major AI
 * search/agent fetcher (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot,
 * Claude-SearchBot, Claude-User, PerplexityBot, Google-Extended,
 * Applebot, DuckAssistBot, Meta-ExternalAgent) are explicitly allowed
 * so answer engines can index and cite the agency (GEO by default).
 * API routes and the admin area stay disallowed for everyone.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
 // API endpoints have no indexable content: keep crawlers off them.
        disallow: ["/api/", "/admin/"],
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
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
      },
      {
        userAgent: "Claude-SearchBot",
        allow: "/",
      },
      {
        userAgent: "Google-Extended",
        allow: "/",
      },
      {
        userAgent: "Applebot",
        allow: "/",
      },
      {
        userAgent: "DuckAssistBot",
        allow: "/",
      },
      {
        userAgent: "Meta-ExternalAgent",
        allow: "/",
      },
      {
        userAgent: "Claude-User",
        allow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
