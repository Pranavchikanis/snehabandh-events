import { icons } from "lucide-react";

export type IconKey = keyof typeof icons;

export interface Service {
  id: string;
  title: string;
  marathiTitle?: string;
  description: string;
  iconKey: IconKey;
  highlightText?: string;
  accentColor?: string;
}

export interface PackageTier {
  id: string;
  name: string;
  marathiName?: string;
  price: string;
  features: string[];
  ctaLabel: string;
  featured: boolean;
}
