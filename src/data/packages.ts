import { PackageTier } from "../types";

export const packages: PackageTier[] = [
  {
    id: "tier-basic",
    name: "Basic",
    marathiName: "आरंभ (Aarambh)",
    price: "Custom Quote",
    features: [
      "Standard Mandap & Entrance Setup",
      "Basic Lighting & Sound System",
      "Traditional Photography (1 Photographer)",
      "Standard Catering Menu Setup",
      "On-ground Coordinator"
    ],
    ctaLabel: "Enquire Basic",
    featured: false
  },
  {
    id: "tier-premium",
    name: "Premium",
    marathiName: "सन्मान (Sanmaan)",
    price: "Custom Quote",
    features: [
      "Themed Mandap & Floral Decor",
      "Advanced DJ & Ambiance Lighting",
      "Candid & Traditional Photo + Video",
      "Premium Catering with Live Counters",
      "Dedicated Event Manager"
    ],
    ctaLabel: "Explore Premium",
    featured: true
  },
  {
    id: "tier-luxury",
    name: "Luxury",
    marathiName: "राजेशाही (Rajeshahi)",
    price: "Custom Quote",
    features: [
      "Custom Grand Decor & LED Screens",
      "Celebrity DJ & Live Entertainment",
      "Cinematic Wedding Film & Drone Shoots",
      "Exclusive Multi-cuisine Royal Feast",
      "Complete End-to-end Family Assistance"
    ],
    ctaLabel: "Plan Luxury",
    featured: false
  }
];
