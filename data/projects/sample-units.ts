import type { Amenity, Availability, Completion, Furnished } from "@/lib/api/types";
import { propertyRecords } from "./properties";

/** Invented unit facts for the preview. Not an owner quote or a MahaRERA record. */
export type SampleUnit = {
  bhkLabel: string;
  bedrooms: number;
  bathrooms: number;
  balconies: number;
  carpetSqFt: number;
  builtUpSqFt: number;
  wing: string;
  maintenance: string;
  price: number;
  priceLabel: string;
  rateLabel: string;
  floor: number;
  totalFloors: number;
  facing: string;
  parking: string;
  furnished: Furnished;
  furnishingLabel: string;
  completion: Completion;
  completionDate?: string;
  availability: Availability;
  possession: string;
  status: string;
  amenities: Amenity[];
  amenityText: string;
  connectivity: string;
  ownership: string;
  description: string;
};

export const sampleUnits: Record<string, SampleUnit> = Object.fromEntries(
  propertyRecords.map((record) => [record.slug, record.unit as SampleUnit]),
);

export function sampleProjectFields(slug: string) {
  const unit = sampleUnits[slug];
  return {
    startingPrice: unit.priceLabel,
    bhk: unit.bhkLabel,
    carpetArea: `Sample ${unit.carpetSqFt.toLocaleString("en-IN")} sq ft`,
    constructionStatus: unit.status,
    possession: unit.possession,
    rera: "Sample only. Not a MahaRERA number.",
    pricePerSqft: unit.rateLabel,
    amenities: unit.amenityText,
    connectivity: unit.connectivity,
  };
}
