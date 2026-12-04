import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PrivacyContent from "./PrivacyContent";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description: "What info Versatile AI collects, why, and how we keep it safe.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return <PrivacyContent />;
}
