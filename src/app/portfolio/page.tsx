import type { Metadata } from "next";
import PortfolioContent from "./PortfolioContent";

export const metadata: Metadata = {
  title: "What We Build",
  description:
    "Explore the AI-powered solutions Versatile AI builds — from lead generation and email automation to voice agents, workflow automation, and custom integrations.",
};

export default function PortfolioPage() {
  return <PortfolioContent />;
}
