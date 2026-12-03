import type { Metadata } from "next";
import ServicesContent from "./ServicesContent";

export const metadata: Metadata = {
  title: "Services",
  description: "Lead follow up, AI phone agents, inbox and document AI, ops reports and content. Contact me for a quote.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
