import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import ServicesContent from "./ServicesContent";

export const metadata: Metadata = pageMeta({
  title: "AI Automation Services",
  description:
    "Lead follow up, AI phone agents, inbox and document AI, ops reports and content automation for growing US businesses. Contact us for a quote.",
  path: "/services",
});

export default function ServicesPage() {
  return <ServicesContent />;
}
