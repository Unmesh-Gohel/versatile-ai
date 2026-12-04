import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import AboutContent from "./AboutContent";

export const metadata: Metadata = pageMeta({
  title: "About Unmesh Gohel, Founder",
  description:
    "Meet Unmesh Gohel, the network engineer who builds every Versatile AI system himself. An AI automation agency for growing US businesses, based in Woodbridge, NJ.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutContent />;
}
