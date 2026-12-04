import HomeHero from "@/components/home/HomeHero";
import ServicesCarousel from "@/components/home/ServicesCarousel";
import LeakCalculator from "@/components/home/LeakCalculator";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import CTA from "@/components/sections/CTA";
import Faq from "@/components/home/Faq";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ServicesCarousel />
      <FeaturedWork />
      <LeakCalculator />
      <Faq />
      <CTA />
    </>
  );
}
