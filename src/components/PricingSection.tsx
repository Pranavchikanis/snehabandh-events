import { packages } from "@/data/packages";
import { PricingCard } from "./PricingCard";
import { SectionHeading } from "./SectionHeading";

export function PricingSection() {
  return (
    <section className="px-5 py-14 bg-white w-full border-t border-primary/5">
      <SectionHeading 
        title="Packages" 
        subtitle="Transparent options designed for every family's unique needs." 
      />
      <div className="flex flex-col gap-7 mt-6">
        {packages.map(pkg => (
          <PricingCard key={pkg.id} tier={pkg} />
        ))}
      </div>
    </section>
  );
}
