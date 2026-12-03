import type { Metadata } from "next";
import TermsContent from "./TermsContent";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The rules for using the Versatile AI website and services.",
};

export default function TermsPage() {
  return <TermsContent />;
}
