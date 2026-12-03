import HomeHero from "@/components/home/HomeHero";
import ServicesCarousel from "@/components/home/ServicesCarousel";
import LeakCalculator from "@/components/home/LeakCalculator";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import CTA from "@/components/sections/CTA";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ServicesCarousel />
      <FeaturedWork />
      <LeakCalculator />
      <CTA />
    </>
  );
}
