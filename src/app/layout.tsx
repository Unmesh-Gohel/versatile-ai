import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { FOUNDER, SITE_CONFIG } from "@/lib/constants";
import { ldJson, siteGraph } from "@/lib/schema";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.seoTitle,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.name,
  authors: [{ name: FOUNDER.name, url: `${SITE_CONFIG.url}/about` }],
  creator: FOUNDER.name,
  publisher: SITE_CONFIG.name,
  keywords: [
    "AI automation agency",
    "AI automation for small business",
    "business process automation",
    "workflow automation agency",
    "AI agents for business",
    "AI voice agent",
    "speed to lead automation",
    "lead follow up automation",
    "GoHighLevel automation",
    "CRM automation",
    "AI automation consultant",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE_CONFIG.seoTitle,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.seoTitle,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  other: {
    "geo.region": `${SITE_CONFIG.address.country}-${SITE_CONFIG.address.region}`,
    "geo.placename": SITE_CONFIG.address.locality,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-US"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(siteGraph())} />
        <SmoothScroll>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScroll>
        <Analytics />
      </body>
    </html>
  );
}
