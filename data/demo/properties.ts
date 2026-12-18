import type { Amenity, ArchStyle, Availability, Completion, Furnished, Property, PropertyStory, PropertyType, Purpose } from "@/lib/api/types";
import type { L } from "@/lib/i18n/config";
import { neighborhoods } from "./neighborhoods";
import { makeFloorPlan } from "./floorplan";
import { formatArea } from "@/lib/i18n/format";
import { arkImages } from "@/lib/ark-images";
import { ph } from "./images";

/**
 * DEMO CATALOG — every listing is fictional sample data for illustrative locations in Mumbai.
 * Prices, areas, availability and agents are illustrative and must not be read as real offers.
 */
type Seed = {
  n: number;
  slug: string;
  title: L;
  summary: L;
  purpose: Purpose;
  price: number;
  type: PropertyType;
  style: ArchStyle;
  beds: number;
  baths: number;
  area: number;
  hood: string;
  agent: string;
  images: [number, string][]; // [photo index, alt text]
  amenities: Amenity[];
  plot?: number;
  floor?: number;
  floors?: number;
  furnished?: Furnished;
  completion?: Completion;
  completionDate?: string;
  availability?: Availability;
  availableFrom?: string;
  period?: "month" | "year";
  dev?: string;
  featured?: boolean;
  story?: PropertyStory;
  added: string;
  brochure?: boolean;
  tour?: boolean;
};

const hoodMap = Object.fromEntries(neighborhoods.map((h) => [h.slug, h]));

const T_TYPE: Record<PropertyType, L> = {
  commercial: { en: "Commercial building" },
  villa: { en: "villa" },
  apartment: { en: "apartment" },
  penthouse: { en: "penthouse" },
  townhouse: { en: "townhouse" },
  residence: { en: "residence" },
  house: { en: "house" },
  land: { en: "plot of land" },
};

function build(s: Seed): Property {
  const h = hoodMap[s.hood];
  const isLand = s.type === "land";
  const jitter = ((s.n * 37) % 60) - 30;
  const desc: L = isLand
    ? {
        en: `${s.summary.en} A ${formatArea(s.area, "en")} plot in ${h.name.en}. This is a sample listing: zoning, title and utilities are not verified and the details are illustrative.`,
      }
    : {
        en: `${s.summary.en} A ${s.beds} BHK ${T_TYPE[s.type].en} of ${formatArea(s.area, "en")} in ${h.name.en}. This is a sample listing; every detail is illustrative and not an offer.`,
      };
  const floors = s.floors ?? (s.type === "villa" || s.type === "house" || s.type === "townhouse" ? 2 : 1);
  return {
    id: `p-${String(s.n).padStart(3, "0")}`,
    slug: s.slug,
    ref: String(s.n).padStart(3, "0"),
    title: s.title,
    summary: s.summary,
    description: desc,
    purpose: s.purpose,
    price: s.price,
    currency: "INR",
    pricePeriod: s.purpose === "rent" ? (s.period ?? "month") : undefined,
    type: s.type,
    style: s.style,
    bedrooms: s.beds,
    bathrooms: s.baths,
    area: s.area,
    plotArea: s.plot,
    floor: s.floor,
    furnished: isLand ? "na" : (s.furnished ?? "unfurnished"),
    completion: s.completion ?? "ready",
    completionDate: s.completionDate,
    availability: s.availability ?? "available",
    availableFrom: s.availableFrom,
    neighborhood: s.hood,
    location: { en: `${h.name.en}, Mumbai, India` },
    geo: { x: Math.round(h.geo.x + jitter * 1.1), y: Math.round(h.geo.y + ((s.n * 53) % 70) - 35) },
    amenities: s.amenities,
    images: s.images.map(([i, en], index) => {
      if (index === 0) {
        if (s.type === "penthouse") return arkImages.skyline;
        if (s.type === "apartment") return h.image;
        if (!isLand) return arkImages.villa;
      }
      if (!isLand && index === 1) return arkImages.living;
      return ph(i, en, { en: "Illustrative stock image" });
    }),
    floorPlan: isLand ? undefined : makeFloorPlan(s.beds, s.baths, floors, { terrace: s.amenities.includes("terrace") || s.amenities.includes("balcony"), garage: s.amenities.includes("parking") && s.type !== "apartment" && s.type !== "penthouse" }),
    story: s.story,
    agentId: s.agent,
    developmentId: s.dev,
    featured: s.featured,
    addedAt: s.added,
    brochureUrl: s.brochure ? "/demo/ark-sample-brochure.pdf" : undefined,
    virtualTourUrl: undefined,
    videoUrl: undefined,
    isDemo: true,
  };
}

export const PARKED_PROPERTY_SLUGS = [
  "the-limestone-house",
  "salt-point-residence",
  "courtyard-villa",
  "pavilion-on-the-hill",
  "black-timber-house",
  "marea-terrace-villa",
  "palm-court-villa",
  "slate-and-cedar",
  "row-house-nine",
  "the-red-door-townhouse",
  "skyline-one-penthouse",
  "crown-terrace-penthouse",
  "glass-crown-sky-home",
  "slate-corner-apartments",
  "white-cube-flat",
  "harbor-loft-no-12",
  "balcony-terrace-apartment",
  "courtyard-studio",
  "old-quarter-flat",
  "orchard-family-home",
  "maple-lane-house",
  "gable-house",
  "green-lawn-house",
  "shingle-porch-house",
  "lantern-house",
  "ridge-plot",
  "meadow-plot",
  "lakeside-plot",
  "harbor-view-loft-rent",
] as const;

// parked: fictional sample homes with repeated AI-labelled photos. Not rendered on Buy, Rent, or All listings.
const rows: Seed[] = [
/*
  {
    n: 1, slug: "the-limestone-house", title: { en: "The Limestone House" },
    summary: { en: "A family villa with a shaded verandah and a private garden for evenings outdoors." },
    purpose: "sale", price: 38500000, type: "villa", style: "contemporary", beds: 5, baths: 6, area: 520, plot: 1400, hood: "cedar-heights", agent: "ag-1",
    images: [[92, "Limestone villa with pool terrace"], [89, "Open-plan living space"], [74, "Stone-clad bathroom"], [76, "Living room opening to the pool"]],
    amenities: ["pool", "garden", "parking", "security", "smart-home", "terrace", "city-view"], featured: true, added: "2026-10-20", brochure: true, tour: true,
    story: {
      exterior: { en: "Pale limestone planes step back from the road, revealing a single deep terrace." },
      interior: { en: "A double-height living hall organizes the plan; bedrooms sit quietly along the upper gallery." },
      materials: { en: "Honed limestone, oiled oak, blackened steel and lime plaster." },
      light: { en: "North-light clerestories and deep eaves temper the afternoon sun." },
      outdoor: { en: "A 14 m pool terrace and olive-planted gardens step down the slope." },
    },
  },
  {
    n: 2, slug: "salt-point-residence", title: { en: "Salt Point Residence" },
    summary: { en: "A spacious villa with separate family and guest areas and room for outdoor dining." },
    purpose: "sale", price: 46000000, type: "villa", style: "modernist", beds: 6, baths: 7, area: 610, plot: 1250, hood: "saltwater-point", agent: "ag-2",
    images: [[85, "White villa and pool"], [87, "Primary suite"], [86, "Kitchen with timber joinery"], [60, "Bedroom with glazed wall"]],
    amenities: ["pool", "garden", "parking", "security", "smart-home", "terrace", "sea-view", "spa"], featured: true, added: "2026-10-18", brochure: true,
    story: {
      exterior: { en: "Stacked white volumes cantilever over a stepped pool deck." },
      light: { en: "East-facing bedrooms catch sunrise; the west deck is shaded by a deep pergola." },
      outdoor: { en: "Pool, outdoor kitchen and a covered lounge toward the water." },
    },
  },
  {
    n: 3, slug: "courtyard-villa", title: { en: "The Courtyard Villa" },
    summary: { en: "Rooms open onto an internal courtyard that brings light and shade into the home." },
    purpose: "sale", price: 29000000, type: "villa", style: "modernist", beds: 4, baths: 5, area: 420, plot: 900, hood: "garden-terraces", agent: "ag-1",
    images: [[41, "Whitewashed courtyard villa"], [72, "Arched windows in the living room"], [24, "Glazed lounge"], [21, "Concrete gallery corridor"]],
    amenities: ["garden", "parking", "security", "terrace", "fireplace"], featured: true, added: "2026-10-12",
    story: { exterior: { en: "A white box opens inward around a lemon-tree court." }, light: { en: "Light enters from the courtyard, never directly from the street." } },
  },
  {
    n: 4, slug: "pavilion-on-the-hill", title: { en: "Pavilion on the Hill" },
    summary: { en: "A villa with generous sit-outs and a floor plan for shared family living." },
    purpose: "sale", price: 52000000, type: "villa", style: "contemporary", beds: 5, baths: 6, area: 580, plot: 1800, hood: "cedar-heights", agent: "ag-1",
    images: [[77, "Timber-clad pavilion house"], [75, "Living area with stair"], [88, "Dining under a void"], [79, "Pool seen through glazing"]],
    amenities: ["pool", "garden", "parking", "smart-home", "security", "city-view", "gym", "terrace"], featured: true, added: "2026-10-09", brochure: true,
    story: { materials: { en: "Western red cedar, board-marked concrete and low-iron glass." }, interior: { en: "A floating stair divides living and sleeping zones." } },
  },
  {
    n: 5, slug: "black-timber-house", title: { en: "Black Timber House" },
    summary: { en: "An independent home with a warm timber interior and a garden-facing living area." },
    purpose: "sale", price: 31000000, type: "house", style: "contemporary", beds: 4, baths: 4, area: 360, plot: 780, hood: "meridian-park", agent: "ag-4",
    images: [[82, "Black timber house at dusk"], [81, "Warm timber living room"], [37, "Fireplace lounge"], [83, "Garden elevation"]],
    amenities: ["garden", "parking", "fireplace", "security", "smart-home"], added: "2026-10-05",
  },
  {
    n: 6, slug: "marea-terrace-villa", title: { en: "Marea Terrace Villa" },
    summary: { en: "A villa with a wide terrace and space for entertaining across two levels." },
    purpose: "sale", price: 34000000, type: "villa", style: "mediterranean", beds: 5, baths: 5, area: 470, plot: 1100, hood: "saltwater-point", agent: "ag-2",
    images: [[57, "Mediterranean villa with palms"], [53, "Sun-filled dining room"], [54, "Open living area"], [55, "Glazed conservatory lounge"]],
    amenities: ["pool", "garden", "balcony", "terrace", "parking", "sea-view", "maid-room"], added: "2026-09-29",
  },
  {
    n: 7, slug: "palm-court-villa", title: { en: "Palm Court Villa" },
    summary: { en: "A family villa arranged around outdoor seating and a planted courtyard." },
    purpose: "sale", price: 27500000, type: "villa", style: "mediterranean", beds: 4, baths: 5, area: 390, plot: 820, hood: "saltwater-point", agent: "ag-2",
    images: [[93, "White villa with pool"], [91, "Bright kitchen"], [52, "Island kitchen"], [51, "Pantry kitchen"]],
    amenities: ["pool", "garden", "terrace", "parking", "sea-view", "security"], added: "2026-09-24",
  },
  {
    n: 8, slug: "slate-and-cedar", title: { en: "Slate & Cedar" },
    summary: { en: "An independent house with a four-bedroom layout and a private garden." },
    purpose: "sale", price: 16500000, type: "house", style: "contemporary", beds: 4, baths: 4, area: 310, plot: 600, hood: "cedar-heights", agent: "ag-5",
    images: [[70, "Timber and slate contemporary house"], [71, "Grey living room"], [73, "Gallery wall living room"], [14, "White kitchen"]],
    amenities: ["garden", "parking", "smart-home", "security"], completion: "under-construction", completionDate: "2027-03", dev: "cedar-terraces", availability: "available", added: "2026-10-22",
  },
  {
    n: 9, slug: "row-house-nine", title: { en: "Row House No. 9" },
    summary: { en: "A row house with a compact plot and separate spaces for work and family life." },
    purpose: "sale", price: 11500000, type: "townhouse", style: "traditional", beds: 3, baths: 3, area: 210, plot: 280, hood: "quarry-lane", agent: "ag-5",
    images: [[59, "Row of townhouses"], [18, "Brick-walled lounge"], [23, "Plant-filled living room"], [34, "Open dining and kitchen"]],
    amenities: ["garden", "parking", "terrace"], completion: "off-plan", completionDate: "2028-12", dev: "quarry-lane-residences", availability: "coming-soon", added: "2026-10-25",
  },
  {
    n: 10, slug: "the-red-door-townhouse", title: { en: "The Red Door Townhouse" },
    summary: { en: "A townhouse with a sheltered entrance and separate living and dining areas." },
    purpose: "sale", price: 9800000, type: "townhouse", style: "traditional", beds: 3, baths: 2, area: 185, plot: 140, hood: "old-quarter", agent: "ag-4",
    images: [[6, "Brick townhouse with red door"], [38, "Living room with red armchair"], [39, "Bedroom with reading light"], [17, "Bright lounge"]],
    amenities: ["fireplace", "balcony"], furnished: "semi", added: "2026-09-18",
  },
  {
    n: 11, slug: "skyline-one-penthouse", title: { en: "Skyline One Penthouse" },
    summary: { en: "A high-floor home with a broad terrace and space for family and guests." },
    purpose: "sale", price: 68000000, type: "penthouse", style: "contemporary", beds: 4, baths: 5, area: 430, floor: 42, hood: "skyline-district", agent: "ag-3",
    images: [[42, "Skyline from the penthouse terrace"], [25, "Penthouse lounge"], [31, "Primary bedroom"], [26, "Guest bedroom"]],
    amenities: ["terrace", "city-view", "sea-view", "concierge", "gym", "elevator", "parking", "smart-home", "rooftop"], featured: true, furnished: "furnished", added: "2026-10-23", brochure: true,
    story: { light: { en: "Floor-to-ceiling glazing on three sides: sunrise over the water, sunset across the towers." }, outdoor: { en: "A continuous terrace with a lap pool at the south corner." } },
  },
  {
    n: 12, slug: "crown-terrace-penthouse", title: { en: "Crown Terrace Penthouse" },
    summary: { en: "A three-bedroom penthouse with an open living area and a private terrace." },
    purpose: "sale", price: 54000000, type: "penthouse", style: "minimalist", beds: 3, baths: 4, area: 360, floor: 38, hood: "skyline-district", agent: "ag-3",
    images: [[13, "Towers at golden hour"], [49, "Open-plan lounge"], [43, "Loft-style library living"]],
    amenities: ["rooftop", "terrace", "concierge", "city-view", "elevator", "parking"], furnished: "semi", floors: 2, added: "2026-10-01",
  },
  {
    n: 13, slug: "glass-crown-sky-home", title: { en: "Glass Crown Sky Home" },
    summary: { en: "A sample monthly rental with three bedrooms and an elevated view." },
    purpose: "rent", price: 95000, type: "penthouse", style: "contemporary", beds: 3, baths: 3, area: 280, floor: 31, hood: "skyline-district", agent: "ag-6",
    images: [[28, "Glazed tower"], [0, "Reflective glass facade"]],
    amenities: ["city-view", "concierge", "gym", "pool", "elevator", "parking"], furnished: "furnished", availableFrom: "2026-12-01", added: "2026-10-27",
  },
  {
    n: 14, slug: "slate-corner-apartments", title: { en: "Slate Corner Apartment" },
    summary: { en: "A two-bedroom flat with a shaded balcony and a practical layout for everyday living." },
    purpose: "sale", price: 6400000, type: "apartment", style: "contemporary", beds: 2, baths: 2, area: 112, floor: 5, hood: "old-quarter", agent: "ag-4",
    images: [[3, "Slate-clad apartment building"], [17, "Living room with blue sofa"], [14, "Compact white kitchen"]],
    amenities: ["balcony", "elevator", "parking", "security"], furnished: "unfurnished", added: "2026-09-30",
  },
  {
    n: 15, slug: "white-cube-flat", title: { en: "White Cube Flat" },
    summary: { en: "A compact two-bedroom flat with an open living area and a separate kitchen." },
    purpose: "sale", price: 5750000, type: "apartment", style: "minimalist", beds: 2, baths: 2, area: 104, floor: 9, hood: "harbor-row", agent: "ag-5",
    images: [[11, "White cubic apartment building"], [38, "Sample living space"], [39, "Sample bedroom"]],
    amenities: ["balcony", "gym", "pool", "elevator", "sea-view"], completion: "under-construction", completionDate: "2027-06", dev: "harbor-light", added: "2026-10-14",
  },
  {
    n: 16, slug: "harbor-loft-no-12", title: { en: "Harbor Loft No. 12" },
    summary: { en: "A one-bedroom flat with space for a work desk and an open living and dining area." },
    purpose: "sale", price: 5200000, type: "apartment", style: "modernist", beds: 1, baths: 1, area: 78, floor: 12, hood: "harbor-row", agent: "ag-5",
    images: [[33, "Loft building with black and white facade"], [18, "Brick-wall sample interior"], [23, "Plant-lined living room"]],
    amenities: ["balcony", "gym", "concierge", "elevator", "sea-view"], completion: "off-plan", completionDate: "2027-09", dev: "harbor-light", availability: "available", added: "2026-10-19",
  },
  {
    n: 17, slug: "balcony-terrace-apartment", title: { en: "Balcony Terrace Apartment" },
    summary: { en: "A two-bedroom rental flat with a shaded balcony and space for a work desk." },
    purpose: "rent", price: 28000, type: "apartment", style: "contemporary", beds: 2, baths: 2, area: 98, floor: 6, hood: "harbor-row", agent: "ag-6",
    images: [[7, "Apartment block with balconies"], [26, "Bedroom"], [31, "Sunny bedroom"]],
    amenities: ["balcony", "elevator", "parking", "security"], furnished: "semi", availableFrom: "2026-11-15", added: "2026-10-26",
  },
  {
    n: 18, slug: "courtyard-studio", title: { en: "Courtyard Studio" },
    summary: { en: "A compact rental with an open living area and a shaded courtyard outlook." },
    purpose: "rent", price: 14500, type: "apartment", style: "minimalist", beds: 1, baths: 1, area: 46, floor: 2, hood: "old-quarter", agent: "ag-6",
    images: [[46, "Dark apartment facade"], [34, "Open studio living"], [37, "Studio lounge"]],
    amenities: ["elevator", "security"], furnished: "furnished", availableFrom: "2026-11-01", added: "2026-10-21",
  },
  {
    n: 19, slug: "old-quarter-flat", title: { en: "Matunga Flat" },
    summary: { en: "A two-bedroom rental flat with a simple layout for everyday living." },
    purpose: "rent", price: 21000, type: "apartment", style: "contemporary", beds: 2, baths: 1, area: 88, floor: 4, hood: "old-quarter", agent: "ag-6",
    images: [[65, "Mid-rise apartment block"], [14, "White kitchen"], [23, "Living room"]],
    amenities: ["balcony", "elevator"], furnished: "unfurnished", availability: "under-offer", added: "2026-09-14",
  },
  {
    n: 20, slug: "orchard-family-home", title: { en: "Orchard Family Home" },
    summary: { en: "A family house with a covered entrance and a kitchen that opens to the dining area." },
    purpose: "sale", price: 8900000, type: "house", style: "traditional", beds: 4, baths: 3, area: 245, plot: 620, hood: "meridian-park", agent: "ag-4",
    images: [[62, "Family home with porch"], [34, "Family kitchen and dining"], [17, "Living room"]],
    amenities: ["garden", "parking", "fireplace"], added: "2026-09-08",
  },
  {
    n: 21, slug: "maple-lane-house", title: { en: "Maple Lane House" },
    summary: { en: "A three-bedroom rental house with outdoor space and a covered sit-out." },
    purpose: "rent", price: 36000, type: "house", style: "traditional", beds: 3, baths: 2, area: 190, plot: 450, hood: "meridian-park", agent: "ag-6",
    images: [[63, "Craftsman house with porch"], [23, "Plant-filled living room"], [38, "Reading corner"]],
    amenities: ["garden", "parking"], furnished: "unfurnished", availableFrom: "2027-01-01", added: "2026-10-10",
  },
  {
    n: 22, slug: "gable-house", title: { en: "The Gable House" },
    summary: { en: "An independent family house with a separate kitchen and room to entertain." },
    purpose: "sale", price: 7600000, type: "house", style: "traditional", beds: 4, baths: 3, area: 230, plot: 540, hood: "old-quarter", agent: "ag-4",
    images: [[64, "White house with red roof"], [14, "Kitchen"], [37, "Fireside living room"]],
    amenities: ["garden", "fireplace", "parking"], added: "2026-08-30",
  },
  {
    n: 23, slug: "green-lawn-house", title: { en: "Green Lawn House" },
    summary: { en: "A larger family home with a lawn and space for a multigenerational household." },
    purpose: "sale", price: 12500000, type: "house", style: "traditional", beds: 5, baths: 4, area: 340, plot: 700, hood: "meridian-park", agent: "ag-4",
    images: [[69, "Large house facing the lawn"], [18, "Brick-wall lounge"], [39, "Bedroom"]],
    amenities: ["garden", "parking", "security", "gym"], added: "2026-09-02",
  },
  {
    n: 24, slug: "shingle-porch-house", title: { en: "Shingle Porch House" },
    summary: { en: "A four-bedroom rental home with a verandah and separate dining room." },
    purpose: "rent", price: 42000, type: "house", style: "traditional", beds: 4, baths: 3, area: 260, plot: 500, hood: "meridian-park", agent: "ag-6",
    images: [[94, "Shingle house with porch"], [14, "Kitchen"], [34, "Dining room"]],
    amenities: ["garden", "parking", "fireplace"], furnished: "semi", availableFrom: "2026-12-15", added: "2026-10-16",
  },
  {
    n: 25, slug: "lantern-house", title: { en: "The Lantern House" },
    summary: { en: "A three-bedroom independent home with a practical layout and a garden." },
    purpose: "sale", price: 7100000, type: "house", style: "traditional", beds: 3, baths: 3, area: 205, plot: 380, hood: "meridian-park", agent: "ag-4",
    images: [[61, "Gabled house lit at dusk"], [23, "Living room"], [38, "Bedroom"]],
    amenities: ["garden", "parking", "security"], dev: "meridian-gardens", added: "2026-08-20",
  },
  {
    n: 26, slug: "ridge-plot", title: { en: "Ridge Plot" },
    summary: { en: "An illustrative residential plot for comparing land area and budget." },
    purpose: "sale", price: 13500000, type: "land", style: "contemporary", beds: 0, baths: 0, area: 2200, hood: "cedar-heights", agent: "ag-5",
    images: [[27, "Ridge at sunset"], [8, "Mountain backdrop"]],
    amenities: ["city-view"], added: "2026-10-02",
  },
  {
    n: 27, slug: "meadow-plot", title: { en: "Meadow Plot" },
    summary: { en: "An illustrative residential plot with room to consider a garden or courtyard layout." },
    purpose: "sale", price: 5400000, type: "land", style: "minimalist", beds: 0, baths: 0, area: 1600, hood: "meridian-park", agent: "ag-5",
    images: [[22, "Meadow at sunset"]],
    amenities: [], added: "2026-09-12",
  },
  {
    n: 28, slug: "lakeside-plot", title: { en: "Lakeside Plot" },
    summary: { en: "An illustrative residential plot for comparing plot area and location." },
    purpose: "sale", price: 9800000, type: "land", style: "contemporary", beds: 0, baths: 0, area: 1900, hood: "garden-terraces", agent: "ag-5",
    images: [[9, "Lake and mountains"], [1, "Forest path"]],
    amenities: ["garden"], added: "2026-08-15",
  },
  {
    n: 29, slug: "harbor-view-loft-rent", title: { en: "Harbor View Loft" },
    summary: { en: "A two-bedroom rental flat with a furnished living area and a separate work nook." },
    purpose: "rent", price: 39000, type: "apartment", style: "modernist", beds: 2, baths: 2, area: 120, floor: 8, hood: "harbor-row", agent: "ag-2",
    images: [[48, "Glass-roofed atrium building"], [49, "Furnished lounge"], [43, "Loft library"]],
    amenities: ["sea-view", "gym", "concierge", "elevator", "balcony"], furnished: "furnished", availableFrom: "2026-11-20", added: "2026-10-28",
  },
*/
];

export const properties: Property[] = rows.map(build);
