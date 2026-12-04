import { ogCard, OG_SIZE } from "@/lib/og";
import { getPost, POSTS } from "@/content/posts";

export const alt = "Versatile AI blog post";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  return ogCard({
    eyebrow: post ? `${post.category} · Versatile AI blog` : "Versatile AI blog",
    title: post?.title ?? "AI automation for business owners",
    footer: "By Unmesh Gohel, founder of Versatile AI",
  });
}
