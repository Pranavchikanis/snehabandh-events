export const BUSINESS_PHONE = "918237464002"; // Snehabandh Events number

export function generateWhatsAppLink(message: string): string {
  // Safe encoding of text (including Marathi)
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS_PHONE}?text=${encodedMessage}`;
}

export function getPackageInquiryMessage(packageName: string, marathiName?: string): string {
  const name = marathiName ? `${packageName} (${marathiName})` : packageName;
  return `नमस्कार! I am interested in the ${name} package for my upcoming event. Could you please share more details?`;
}

export function getGeneralInquiryMessage(): string {
  return `नमस्कार! I would like to plan my dream event with Snehabandh Events. Can we discuss the details?`;
}
