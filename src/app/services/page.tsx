import type { Metadata } from "next";
import ServicesContent from "./ServicesContent";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore Versatile AI's services — custom AI agents, workflow automation, AI chatbots, system integration, and strategic consulting.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
