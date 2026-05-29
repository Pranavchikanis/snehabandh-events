import { MessageCircle } from "lucide-react";
import { generateWhatsAppLink, getGeneralInquiryMessage } from "@/lib/whatsapp";

export function StickyCTA() {
  const waLink = generateWhatsAppLink(getGeneralInquiryMessage());

  return (
    <div className="fixed bottom-0 left-0 right-0 w-full flex justify-center pointer-events-none z-50">
      <div className="w-full max-w-md pointer-events-auto px-5 pb-6 pt-10 bg-gradient-to-t from-background via-background/95 to-transparent">
        <a 
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-primary text-white py-4 rounded-2xl font-semibold text-[1.1rem] active:scale-[0.98] transition-transform flex items-center justify-center gap-2.5 shadow-xl shadow-primary/20 border-t border-white/10"
        >
          <MessageCircle size={24} />
          <span>Quick Inquiry on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
