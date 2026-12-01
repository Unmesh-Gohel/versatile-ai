import type { Metadata } from "next";
import DemosContent from "./DemosContent";

export const metadata: Metadata = {
  title: "Live Demos",
  description:
    "Try Versatile AI's automation systems in your browser: speed to lead, AI voice agents, inbox triage, field reports, status reports, content engine and more.",
};

export default function DemosPage() {
  return <DemosContent />;
}
