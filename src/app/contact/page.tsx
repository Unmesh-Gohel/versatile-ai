import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us what eats your week. Get a free 30 minute automation audit and a straight answer on whether it is worth automating.",
};

export default function ContactPage() {
  return <ContactContent />;
}
