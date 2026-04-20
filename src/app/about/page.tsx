import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Versatile AI — our mission, team, and approach to building intelligent automation systems for modern businesses.",
};

export default function AboutPage() {
  return <AboutContent />;
}
