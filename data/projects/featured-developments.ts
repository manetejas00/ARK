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
export const featuredDevelopments: Project[] = [
  {
    slug: "aaradhya-parkwood",
    name: "Aaradhya Parkwood",
    developer: "MICL",
    locality: "Mira Road East",
    areaSlug: "mira-road",
    area: "Mira Road",
    startingPrice: CONFIRM,
    bhk: CONFIRM,
    carpetArea: CONFIRM,
    constructionStatus: CONFIRM,
    possession: CONFIRM,
    rera: CONFIRM,
    pricePerSqft: CONFIRM,
    amenities: CONFIRM,
    connectivity: CONFIRM,
    description: "Aaradhya Parkwood by MICL in Mira Road East.",
    // parked: earlier description added "Thane", which is not in the verified fact list.
    // description: "A residential development by MICL in Mira Road East, Thane.",
    sourceUrl: "https://www.micl.com/project/aaradhya-parkwood/",
    image: "/images/projects/aaradhya-parkwood/concept.webp",
    imageAlt: "AI concept — Cane chair and sage accents in a compact lounge",
  },
  {
    slug: "oberoi-sky-city",
    name: "Sky City",
    developer: "Oberoi Realty",
    locality: "Borivali East",
    areaSlug: "borivali",
    area: "Borivali",
    startingPrice: CONFIRM,
    bhk: CONFIRM,
    carpetArea: CONFIRM,
    constructionStatus: CONFIRM,
    possession: CONFIRM,
    rera: CONFIRM,
    pricePerSqft: CONFIRM,
    amenities: CONFIRM,
    connectivity: CONFIRM,
    description: "Sky City by Oberoi Realty in Borivali East.",
    // parked: earlier description named the Western Express Highway, which is not in the verified fact list.
    // description: "Oberoi Realty’s residential development off the Western Express Highway in Borivali East.",
    sourceUrl: "https://nsearchives.nseindia.com/corporate/OBEROIRLTY_06062025190419_Signed_Final_AnnualReport_Notice_intimation.pdf#page=35",
    image: "/images/projects/oberoi-sky-city/concept.webp",
    imageAlt: "AI concept — Sunlit high-rise living room with carved wood and patterned textiles",
  },
  {
    slug: "salasar-kasturi-solitaire",
    name: "Salasar Kasturi Solitaire",
    developer: "Salasar Group",
    locality: "Bhayandar West",
    areaSlug: "bhayandar",
    area: "Bhayandar",
    startingPrice: CONFIRM,
    bhk: "1 and 2 BHK",
    carpetArea: CONFIRM,
    constructionStatus: CONFIRM,
    possession: CONFIRM,
    rera: CONFIRM,
    pricePerSqft: CONFIRM,
    amenities: CONFIRM,
    connectivity: CONFIRM,
    description: "Salasar Kasturi Solitaire by Salasar Group in Bhayandar West. 1 and 2 BHK.",
    sourceUrl: "https://www.salasarbuilders.com/projects",
    image: "/images/projects/salasar-kasturi-solitaire/concept.webp",
    imageAlt: "AI concept — Dining nook with a round wooden table and terracotta floor",
  },
  {
    slug: "godrej-reserve",
    name: "Godrej Reserve",
    developer: "Godrej Properties",
    locality: "Kandivali East",
    areaSlug: "kandivali",
    area: "Kandivali",
    startingPrice: CONFIRM,
    bhk: CONFIRM,
    carpetArea: CONFIRM,
    constructionStatus: CONFIRM,
    possession: CONFIRM,
    rera: CONFIRM,
    pricePerSqft: CONFIRM,
    amenities: CONFIRM,
    connectivity: CONFIRM,
    description: "Godrej Reserve by Godrej Properties in Kandivali East.",
    // parked: earlier description named Akurli Road, which is not in the verified fact list.
    // description: "A residential development by Godrej Properties on Akurli Road in Kandivali East.",
    sourceUrl: "https://www.godrejproperties.com/mumbai/residential/godrej-reserve",
    image: "/images/projects/godrej-reserve/concept.webp",
    imageAlt: "AI concept — Family lounge with bookshelves and a woven rug",
  },
];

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
