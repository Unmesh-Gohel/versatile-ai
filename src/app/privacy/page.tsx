import type { Metadata } from "next";
import PrivacyContent from "./PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Versatile AI collects, uses, and protects your personal information when you use our services and website.",
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
