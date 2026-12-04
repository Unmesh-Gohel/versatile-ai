import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import TermsContent from "./TermsContent";

export const metadata: Metadata = pageMeta({
  title: "Terms and Conditions",
  description: "The rules for using the Versatile AI website and services.",
  path: "/terms",
});

export default function TermsPage() {
  return <TermsContent />;
}
