import { PackageTier } from "@/types";
import { Check } from "lucide-react";
import { generateWhatsAppLink, getPackageInquiryMessage } from "@/lib/whatsapp";

export function PricingCard({ tier }: { tier: PackageTier }) {
  return (
    <div className={`rounded-3xl p-6 relative flex flex-col gap-5 transition-transform ${
      tier.featured 
        ? "bg-white border-2 border-accent shadow-xl scale-[1.01]" 
        : "bg-white/70 border border-primary/10 shadow-sm"
    }`}>
      {tier.featured && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-accent text-primary font-bold text-xs px-4 py-1.5 rounded-full tracking-wide shadow-sm border border-accent/20">
          Most Popular
        </div>
      )}
      
      <div className="text-center pb-4 border-b border-primary/5">
        <h3 className={`text-2xl font-bold ${tier.featured ? 'text-primary' : 'text-foreground'}`}>{tier.name}</h3>
        {tier.marathiName && <p className="text-[0.9rem] font-medium text-foreground/60 mt-0.5">{tier.marathiName}</p>}
      </div>
      
      <div className="text-center py-1">
        <span className="text-xl font-semibold text-foreground/90">{tier.price}</span>
      </div>
      
      <ul className="space-y-3.5 mt-2 flex-1 px-1">
        {tier.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 text-[0.95rem] text-foreground/85 leading-snug">
            <Check size={18} className="text-primary mt-[2px] shrink-0" strokeWidth={2.5} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      
      <a 
        href={generateWhatsAppLink(getPackageInquiryMessage(tier.name, tier.marathiName))}
        target="_blank"
        rel="noopener noreferrer"
        className={`w-full py-4 mt-4 rounded-2xl font-semibold text-[1.05rem] flex items-center justify-center transition-all active:scale-[0.98] ${
          tier.featured 
            ? "bg-primary text-white shadow-lg shadow-primary/20" 
            : "bg-white text-primary border-2 border-primary/15 hover:bg-primary/5"
        }`}
      >
        {tier.ctaLabel}
      </a>
    </div>
  );
}
