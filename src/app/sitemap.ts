import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { POSTS, sortedPosts } from "@/content/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestPost = sortedPosts()[0]?.date;
  const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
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
      ...(p.path === "/blog" && latestPost ? { lastModified: latestPost } : {}),
    })),
    ...POSTS.map((p) => ({
      url: `${SITE_CONFIG.url}/blog/${p.slug}`,
      lastModified: p.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
