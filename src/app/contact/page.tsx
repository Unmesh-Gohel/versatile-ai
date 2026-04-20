import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Versatile AI. Book a free consultation and discover how AI automation can transform your business.",
};

export default function ContactPage() {
  return <ContactContent />;
}
