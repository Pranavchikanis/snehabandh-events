import { MessageCircle, Sparkles } from "lucide-react";
import { generateWhatsAppLink, getGeneralInquiryMessage } from "@/lib/whatsapp";

export function Hero() {
  const waLink = generateWhatsAppLink(getGeneralInquiryMessage());

  return (
    <section className="flex flex-col items-center pt-16 pb-12 px-6 text-center w-full min-h-[75vh] justify-center relative">
      {/* Decorative Gold Accent */}
      <div className="inline-flex items-center justify-center p-3 bg-muted rounded-full mb-6 border border-accent/30 text-accent">
        <Sparkles size={28} />
      </div>
      
      {/* Headlines */}
      <div className="space-y-4 mb-6 w-full">
        <h1 className="text-4xl font-bold text-primary leading-[1.35] tracking-tight">
          तुमच्या आनंदाची <br /> सुंदर सुरुवात
        </h1>
        <p className="text-[1.1rem] text-foreground/80 font-medium px-2">
          Crafting unforgettable celebrations that honor your family's traditions and values.
        </p>
      </div>

      {/* Trust Message */}
      <div className="bg-white/60 backdrop-blur-sm rounded-2xl px-5 py-4 mb-10 border border-primary/10 shadow-sm w-full max-w-[90%] mx-auto">
        <p className="text-[0.95rem] text-foreground/70 leading-relaxed">
          Trusted by families for authentic, stress-free weddings—from intimate Haldi to grand Reception nights.
        </p>
      </div>

      {/* CTAs */}
      <div className="w-full flex flex-col gap-3.5 mt-auto sm:mt-0">
        <a 
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-primary text-white py-4 rounded-2xl font-semibold text-[1.1rem] active:scale-[0.98] transition-transform flex items-center justify-center gap-2.5 shadow-lg shadow-primary/20"
          aria-label="Contact us on WhatsApp"
        >
          <MessageCircle size={22} />
          <span>Plan Your Dream Wedding</span>
        </a>
        
        <a 
          href="#packages"
          className="w-full bg-transparent text-primary py-4 rounded-2xl font-semibold text-[1.05rem] active:scale-[0.98] transition-transform flex items-center justify-center border-2 border-primary/15 hover:bg-primary/5"
        >
          Explore Our Packages
        </a>
      </div>
    </section>
  );
}

