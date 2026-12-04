import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { POSTS } from "@/content/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/portfolio", "/blog", "/about", "/contact", "/privacy", "/terms"].map((path) => ({
    url: `${SITE_CONFIG.url}${path}`,
  }));
  const posts = POSTS.map((p) => ({ url: `${SITE_CONFIG.url}/blog/${p.slug}`, lastModified: p.date }));
  return [...pages, ...posts];
}
