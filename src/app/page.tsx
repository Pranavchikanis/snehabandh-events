import { Hero } from "@/components/Hero";
import { ServicesSection } from "@/components/ServicesSection";
import { PricingSection } from "@/components/PricingSection";
import { StickyCTA } from "@/components/StickyCTA";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col w-full pb-28">
      <Hero />
      <ServicesSection />
      <PricingSection />
      <StickyCTA />
    </main>
  );
}

