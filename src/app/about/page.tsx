import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Unmesh Gohel, the network engineer who builds every Versatile AI system himself. Fixed price, founder built, for small businesses.",
};

export default function AboutPage() {
  return <AboutContent />;
}
