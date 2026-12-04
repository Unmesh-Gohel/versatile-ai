import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";

/**
 * Per page metadata: title, description, canonical URL, and matching Open Graph / X cards.
 * Next.js does not merge nested openGraph objects, so each page sets its own.
 */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const full = `${title} | ${SITE_CONFIG.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type,
      // Site card by default. Blog posts have their own opengraph-image file, which wins.
      images: ["/opengraph-image"],
      ...(publishedTime ? { publishedTime, authors: [`${SITE_CONFIG.url}/about`] } : {}),
    },
    twitter: { card: "summary_large_image", title: full, description, images: ["/opengraph-image"] },
  };
}
