import type { MetadataRoute } from "next";
import { SOLUTIONS } from "@/lib/solutions";
import { SITE_URL } from "@/lib/site";

const BASE = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" },
    { path: "/studio", priority: 0.9, changeFrequency: "weekly" },
    { path: "/growth", priority: 0.8, changeFrequency: "monthly" },
    { path: "/free-tools", priority: 0.8, changeFrequency: "weekly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/brand", priority: 0.5, changeFrequency: "monthly" },
    { path: "/work", priority: 0.8, changeFrequency: "monthly" },
  ];

  // No lastModified: stamping `new Date()` on every build tells crawlers
  // every URL changed every deploy. Add real per-page dates when content
  // actually changes.
  return [
    ...routes.map((r) => ({
      url: `${BASE}${r.path}`,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    // Programmatic long-tail landing pages
    ...SOLUTIONS.map((s) => ({
      url: `${BASE}/solutions/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
