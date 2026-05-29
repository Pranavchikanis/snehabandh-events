import { services } from "@/data/services";
import { ServiceCard } from "./ServiceCard";
import { SectionHeading } from "./SectionHeading";

export function ServicesSection() {
  return (
    <section className="px-5 py-14 bg-[#fdfbf7] w-full">
      <SectionHeading 
        title="Our Services" 
        subtitle="Everything you need for a seamless, joyous celebration." 
      />
      <div className="flex flex-col gap-4 mt-2">
        {services.map(service => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
