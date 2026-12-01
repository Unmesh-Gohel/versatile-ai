import HomeHero from "@/components/home/HomeHero";
import ServicesCarousel from "@/components/home/ServicesCarousel";
import LeakCalculator from "@/components/home/LeakCalculator";
import { AuditAd, FounderAd, Offers, PromoTicker } from "@/components/home/Promos";
import { FeaturedWork, LatestPosts } from "@/components/home/FeaturedWork";
import CTA from "@/components/sections/CTA";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <PromoTicker />
      <ServicesCarousel />
      <LeakCalculator />
      <FeaturedWork />
      <AuditAd />
      <Offers />
      <LatestPosts />
      <CTA />
      <FounderAd />
    </>
  );
}
