import type { Metadata } from "next";
import PrivacyContent from "./PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What info Versatile AI collects, why, and how we keep it safe.",
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
