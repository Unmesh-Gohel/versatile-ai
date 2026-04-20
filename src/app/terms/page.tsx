import type { Metadata } from "next";
import TermsContent from "./TermsContent";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Review the terms and conditions governing the use of Versatile AI services, website, and AI-powered solutions.",
};

export default function TermsPage() {
  return <TermsContent />;
}
