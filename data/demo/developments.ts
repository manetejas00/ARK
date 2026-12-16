import type { Development } from "@/lib/api/types";

// parked: fictional sample projects outside the four areas. They used shared AI-labelled photos.
/*
import { arkImages } from "@/lib/ark-images";
import { ph } from "./images";

const stock = (index: number, alt: string) => ph(index, alt, { en: "Illustrative stock image" });

/** Fictional projects. Progress, dates and unit counts are SAMPLE data. * /
export const developments: Development[] = [
  {
    slug: "quarry-lane-residences",
    name: { en: "Chembur Residences" },
    developer: { en: "Demo Developer Studio" },
    tagline: { en: "Brick façades and planted shared terraces" },
    description: {
      en: "A sample off-plan apartment concept centred on landscaped communal space. All details are illustrative and not an offer.",
    },
    status: "off-plan", progress: 8, completionQuarter: "Q4 2028",
    neighborhood: "quarry-lane", geo: { x: 455, y: 850 }, priceFrom: 8900000, currency: "INR",
    units: 36, unitsAvailable: 31,
    images: [arkImages.chembur, stock(84, "Reference photo of a contemporary residential façade")],
    phases: [
      { label: { en: "Concept planning" }, done: true, date: "2026 Q1" },
      { label: { en: "Groundworks" }, done: false, date: "2027 Q1" },
      { label: { en: "Structure" }, done: false, date: "2027 Q4" },
      { label: { en: "Handover" }, done: false, date: "2028 Q4" },
    ],
    amenities: ["garden", "parking", "security", "terrace"], isDemo: true,
  },
  {
    slug: "harbor-light",
    name: { en: "Bandra West Terraces" },
    developer: { en: "Demo Developer Studio" },
    tagline: { en: "Apartments with a long view of the water" },
    description: {
      en: "A sample under-construction apartment concept in Bandra West. All details are illustrative.",
    },
    status: "under-construction", progress: 54, completionQuarter: "Q2 2027",
    neighborhood: "harbor-row", geo: { x: 300, y: 735 }, priceFrom: 5200000, currency: "INR",
    units: 120, unitsAvailable: 47,
    images: [arkImages.apartment, arkImages.living, stock(0, "Reference photo of a reflective building façade")],
    phases: [
      { label: { en: "Masterplan approved" }, done: true, date: "2024 Q2" },
      { label: { en: "Groundworks" }, done: true, date: "2025 Q1" },
      { label: { en: "Structure" }, done: false, date: "2026 Q4" },
      { label: { en: "Handover" }, done: false, date: "2027 Q2" },
    ],
    amenities: ["gym", "pool", "concierge", "elevator", "parking", "sea-view"], isDemo: true,
  },
  {
    slug: "cedar-terraces",
    name: { en: "Malabar Hill Terraces" },
    developer: { en: "Demo Developer Studio" },
    tagline: { en: "Houses stepping down the ridge" },
    description: {
      en: "A sample under-construction group of contemporary houses on terraced plots. All details are illustrative.",
    },
    status: "under-construction", progress: 71, completionQuarter: "Q1 2027",
    neighborhood: "cedar-heights", geo: { x: 790, y: 225 }, priceFrom: 14500000, currency: "INR",
    units: 14, unitsAvailable: 5,
    images: [arkImages.villa, stock(78, "Reference photo of a house in evening light")],
    phases: [
      { label: { en: "Masterplan approved" }, done: true, date: "2024 Q4" },
      { label: { en: "Structure" }, done: true, date: "2025 Q4" },
      { label: { en: "Finishes" }, done: false, date: "2026 Q4" },
      { label: { en: "Handover" }, done: false, date: "2027 Q1" },
    ],
    amenities: ["garden", "pool", "security", "smart-home", "parking"], isDemo: true,
  },
  {
    slug: "meridian-gardens",
    name: { en: "Borivali Gardens" },
    developer: { en: "Demo Developer Studio" },
    tagline: { en: "Family apartments around landscaped gardens" },
    description: {
      en: "A sample completed apartment development facing landscaped pedestrian gardens. All details are illustrative.",
    },
    status: "ready", progress: 100, completionQuarter: "Completed",
    neighborhood: "meridian-park", geo: { x: 140, y: 575 }, priceFrom: 6400000, currency: "INR",
    units: 22, unitsAvailable: 4,
    images: [arkImages.gardens, stock(5, "Reference photo of a residential street")],
    phases: [
      { label: { en: "Masterplan approved" }, done: true, date: "2022" },
      { label: { en: "Construction" }, done: true, date: "2024" },
      { label: { en: "Handover" }, done: true, date: "2025" },
    ],
    amenities: ["garden", "parking", "security"], isDemo: true,
  },
];

*/

export const developments: Development[] = [];
