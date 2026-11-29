import type { Localized } from "@/lib/i18n";

export type CategoryId =
  | "industrial"
  | "medical-devices"
  | "laboratory-filtration"
  | "writing-instruments"
  | "air-care"
  | "water-filtration"
  | "food-and-beverage"
  | "oil-gas"
  | "pva-biodegradable";

export type Category = {
  id: CategoryId;
  name: Localized<string>;
};

export const categories: Category[] = [
  {
    id: "industrial",
    name: { fa: "صنعتی", en: "Industrial" },
  },
  {
    id: "medical-devices",
    name: { fa: "تجهیزات پزشکی", en: "Medical Devices" },
  },
  {
    id: "laboratory-filtration",
    name: { fa: "فیلتراسیون آزمایشگاه", en: "Laboratory Filtration" },
  },
  {
    id: "writing-instruments",
    name: { fa: "لوازم التحریر", en: "Writing Instruments" },
  },
  {
    id: "air-care",
    name: { fa: "مراقبت از هوا", en: "Air Care" },
  },
  {
    id: "water-filtration",
    name: { fa: "فیلتراسیون آب", en: "Water Filtration" },
  },
  {
    id: "food-and-beverage",
    name: { fa: "غذا و نوشیدنی", en: "Food & Beverage" },
  },
  {
    id: "oil-gas",
    name: { fa: "نفت و گاز", en: "Oil & Gas" },
  },
  {
    id: "pva-biodegradable",
    name: {
      fa: "PVA و زیست‌تخریب‌پذیر",
      en: "PVA & Biodegradable",
    },
  },
];
