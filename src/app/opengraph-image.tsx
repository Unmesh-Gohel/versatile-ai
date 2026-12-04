import { ogCard, OG_SIZE } from "@/lib/og";

export const alt = "Versatile AI, an AI automation agency for growing US businesses";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    eyebrow: "AI automation agency",
    title: "Stop hiring people to do robot work.",
    footer: "versatileaisolutions.com · Founder built · Serving businesses across the US",
  });
}
