import { icons } from "lucide-react";
import { Service } from "@/types";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.iconKey];
  
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-primary/5 flex flex-col gap-3 active:scale-[0.99] transition-transform">
      <div className="flex items-start gap-4">
        <div className={`p-3.5 rounded-2xl flex-shrink-0 shadow-sm border border-black/5 ${service.accentColor || "bg-muted text-primary"}`}>
          {Icon && <Icon size={24} strokeWidth={2.2} />}
        </div>
        <div className="flex flex-col gap-0.5 pt-1">
          <h3 className="font-bold text-foreground text-lg leading-snug">{service.title}</h3>
          {service.marathiTitle && (
            <p className="text-sm text-primary font-medium">{service.marathiTitle}</p>
          )}
        </div>
      </div>
      
      <p className="text-[0.95rem] text-foreground/75 mt-1 leading-relaxed">
        {service.description}
      </p>
      
      {service.highlightText && (
        <div className="mt-2 inline-flex self-start bg-primary/5 text-primary text-xs px-3 py-1.5 rounded-lg font-semibold tracking-wide">
          {service.highlightText}
        </div>
      )}
    </div>
  );
}
