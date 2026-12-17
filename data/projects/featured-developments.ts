import { propertyRecords } from "./properties";
import { sampleProjectFields } from "./sample-units";

export const CONFIRM = "Confirm with developer";

export type Project = {
  slug: string;
  name: string;
  developer: string;
  /** Specific verified location, such as "Mira Road East". */
  locality: string;
  /** One of the four public areas. */
  areaSlug: "bhayandar" | "mira-road" | "borivali" | "kandivali";
  area: string;
  startingPrice: string;
  bhk: string;
  carpetArea: string;
  constructionStatus: string;
  possession: string;
  rera: string;
  pricePerSqft: string;
  amenities: string;
  connectivity: string;
  description: string;
  sourceUrl: string;
  /**
   * Verified WGS84 only. Leave unset when coordinates are not confirmed.
   * Do not invent a pin.
   */
  coordinates?: { lat: number; lng: number };
  image: string;
  imageAlt: string;
};

/**
 * Image inventory — each project has its own file. Do not point two projects at the same path.
 * aaradhya-parkwood -> /images/projects/aaradhya-parkwood/concept.webp
 * oberoi-sky-city -> /images/projects/oberoi-sky-city/concept.webp
 * salasar-kasturi-solitaire -> /images/projects/salasar-kasturi-solitaire/concept.webp
 * godrej-reserve -> /images/projects/godrej-reserve/concept.webp
 * Parked AI illustrations. Do not use these as project photographs:
 * /images/ark/mumbai-malabar-villa.webp
 * /images/ark/mumbai-worli-tower.webp
 * /images/ark/mumbai-bandra-apartments.webp
 * /images/ark/mumbai-seafront-living.webp
 * /images/ark/mumbai-waterfront-hero.webp
 * /images/ark/mumbai-borivali-gardens.webp
 * /images/ark/mumbai-chembur-residences.webp
 */
export const featuredDevelopments: Project[] = propertyRecords.map((record) => ({
  slug: record.slug,
  name: record.name,
  developer: record.developer,
  locality: record.locality,
  areaSlug: record.areaSlug as Project["areaSlug"],
  area: record.area,
  ...sampleProjectFields(record.slug),
  description: record.description,
  sourceUrl: record.sourceUrl,
  image: record.image,
  imageAlt: record.imageAlt,
}));

export type FeaturedDevelopment = Project;

export const PROJECT_COMPARE_ROWS: { key: keyof Project; label: string }[] = [
  { key: "developer", label: "Developer" },
  { key: "locality", label: "Location" },
  { key: "startingPrice", label: "Starting price" },
  { key: "pricePerSqft", label: "Price per square foot" },
  { key: "bhk", label: "BHK configurations" },
  { key: "carpetArea", label: "Carpet area" },
  { key: "possession", label: "Possession date" },
  { key: "constructionStatus", label: "Construction status" },
  { key: "amenities", label: "Amenities" },
  { key: "connectivity", label: "Connectivity" },
  { key: "rera", label: "RERA registration" },
];
