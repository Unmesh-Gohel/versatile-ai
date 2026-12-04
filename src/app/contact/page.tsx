import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import ContactContent from "./ContactContent";

export const metadata: Metadata = pageMeta({
  title: "Book a Free AI Automation Audit",
  description:
    "Tell us what eats your week. Get a free 30 minute AI automation audit and a straight answer on whether it is worth automating. We work with businesses across the US.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactContent />;
}
