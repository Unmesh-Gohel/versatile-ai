import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PortfolioContent from "./PortfolioContent";

export const metadata: Metadata = pageMeta({
  title: "AI Automation Examples by Industry",
  description:
    "AI automation systems Versatile AI has built and tested, by industry: real estate, construction, professional services, B2B, content, healthcare and public sector. Each with the cost math.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return <PortfolioContent />;
}
