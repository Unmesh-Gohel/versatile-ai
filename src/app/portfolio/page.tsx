import type { Metadata } from "next";
import PortfolioContent from "./PortfolioContent";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "AI automation systems Versatile AI has built, by industry: real estate, construction, professional services, B2B, content, healthcare and public sector. Each with the cost math.",
};

export default function PortfolioPage() {
  return <PortfolioContent />;
}
