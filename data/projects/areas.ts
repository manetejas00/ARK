import type { Neighborhood } from "@/lib/api/types";

/**
 * Public catalogue areas. Essay pages for other localities stay parked.
 * lat/lng are the centre of the named locality so the map can point at it.
 * They are not a surveyed building coordinate.
 */
export const PUBLIC_AREA_OPTIONS = [
  { slug: "bhayandar", name: "Bhayandar (BHY)", lat: 19.301, lng: 72.848 },
  { slug: "mira-road", name: "Mira Road", lat: 19.282, lng: 72.869 },
  { slug: "borivali", name: "Borivali", lat: 19.23, lng: 72.86 },
  { slug: "kandivali", name: "Kandivali", lat: 19.204, lng: 72.864 },
  { slug: "dahisar", name: "Dahisar", lat: 19.249, lng: 72.861 },
  { slug: "bandra", name: "Bandra", lat: 19.060, lng: 72.837 },
  { slug: "goregaon-west", name: "Goregaon West", lat: 19.164, lng: 72.842 },
  { slug: "andheri-east", name: "Andheri East", lat: 19.112, lng: 72.869 },
  { slug: "malad-west", name: "Malad West", lat: 19.186, lng: 72.835 },
] as const;

export function areaCentre(slug: string) {
  return PUBLIC_AREA_OPTIONS.find((area) => area.slug === slug);
}

function asFilter(slug: string, name: string, lat: number, lng: number): Neighborhood {
  return {
    slug,
    name: { en: name },
    tagline: { en: name },
    description: { en: "" },
    character: [],
    geo: { x: 500, y: 500, r: 70, lat, lng },
    image: { src: "", width: 1, height: 1, alt: { en: name } },
    sample: { walkability: 0, greenery: 0, nightlife: 0, quiet: 0 },
    sampleAvgPricePerM2: 0,
    isDemo: false,
  };
}

export const publicAreas: Neighborhood[] = PUBLIC_AREA_OPTIONS.map((area) => asFilter(area.slug, area.name, area.lat, area.lng));
