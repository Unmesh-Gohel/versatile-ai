import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { POSTS, sortedPosts } from "@/content/posts";
import { SERVICE_DETAILS } from "@/content/serviceDetails";

/** Date of the last real content change to the main pages. Bump it when you edit them. */
const PAGES_UPDATED = "2026-12-07";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestPost = sortedPosts()
    .map((p) => p.updated ?? p.date)
    .sort()
    .reverse()[0];
  const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/portfolio", priority: 0.9, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
  ];
  return [
    ...pages.map((p) => ({
      url: `${SITE_CONFIG.url}${p.path}`,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
      lastModified: p.path === "/blog" && latestPost ? latestPost : PAGES_UPDATED,
    })),
    ...SERVICE_DETAILS.map((d) => ({
      url: `${SITE_CONFIG.url}/services/${d.id}`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...POSTS.map((p) => ({
      url: `${SITE_CONFIG.url}/blog/${p.slug}`,
      lastModified: p.updated ?? p.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
