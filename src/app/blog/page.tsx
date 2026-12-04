import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import BlogContent from "./BlogContent";

export const metadata: Metadata = pageMeta({
  title: "AI Automation Blog for Business Owners",
  description:
    "How AI automation systems actually work: lead follow up, AI voice agents, content engines and ops reporting. Written for US business owners, with the cost math.",
  path: "/blog",
});

export default function BlogPage() {
  return <BlogContent />;
}
