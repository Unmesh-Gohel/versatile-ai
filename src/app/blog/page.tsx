import type { Metadata } from "next";
import BlogContent from "./BlogContent";

export const metadata: Metadata = {
  title: "Blog",
  description: "How AI automation systems actually work: lead follow up, voice agents, content engines and ops reporting. Written for owners, with the cost math.",
};

export default function BlogPage() {
  return <BlogContent />;
}
