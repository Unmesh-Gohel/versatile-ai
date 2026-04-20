import type { Metadata } from "next";
import BlogContent from "./BlogContent";

export const metadata: Metadata = {
  title: "Blog",
  description: "Insights on AI automation, business intelligence, and the future of work from the Versatile AI team.",
};

export default function BlogPage() {
  return <BlogContent />;
}
