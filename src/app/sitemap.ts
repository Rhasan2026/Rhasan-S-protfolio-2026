import type { MetadataRoute } from "next";
import { SOLUTIONS } from "@/lib/solutions";
import { SITE_URL } from "@/lib/site";

const BASE = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  // lastModified uses real content-change dates (updated in rounds),
  // never build time — stamping new Date() on every build would tell
  // crawlers every URL changed on every deploy.
  const UPDATED_RECENT = new Date("2026-12-30"); // FAQ + free-tools hero round
  const UPDATED_ROUND = new Date("2026-12-28"); // intl/local/pricing rounds

  const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; lastModified?: Date }[] = [
    { path: "/", priority: 1.0, changeFrequency: "weekly", lastModified: UPDATED_RECENT },
    { path: "/services", priority: 0.9, changeFrequency: "weekly", lastModified: UPDATED_ROUND },
    { path: "/studio", priority: 0.9, changeFrequency: "weekly", lastModified: UPDATED_ROUND },
    { path: "/growth", priority: 0.8, changeFrequency: "monthly", lastModified: UPDATED_ROUND },
    { path: "/free-tools", priority: 0.8, changeFrequency: "weekly", lastModified: UPDATED_RECENT },
    { path: "/about", priority: 0.7, changeFrequency: "monthly", lastModified: UPDATED_ROUND },
    { path: "/brand", priority: 0.5, changeFrequency: "monthly", lastModified: UPDATED_ROUND },
    { path: "/work", priority: 0.8, changeFrequency: "monthly", lastModified: UPDATED_ROUND },
    { path: "/guides/saas-pricing-guide", priority: 0.7, changeFrequency: "monthly", lastModified: UPDATED_RECENT },
  ];

  return [
    ...routes.map((r) => ({
      url: `${BASE}${r.path}`,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
      ...(r.lastModified ? { lastModified: r.lastModified } : {}),
    })),
    // Programmatic long-tail landing pages
    ...SOLUTIONS.map((s) => ({
      url: `${BASE}/solutions/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
      lastModified: UPDATED_ROUND,
    })),
  ];
}
