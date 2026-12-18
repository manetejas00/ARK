import { makeFloorPlan } from "@/data/demo/floorplan";
import type { Property } from "@/lib/api/types";
import { SQ_FT_PER_SQ_M } from "@/lib/i18n/format";
import { areaCentre } from "./areas";
import { propertyRecords } from "./properties";
import type { SampleUnit } from "./sample-units";

function listing(project: (typeof propertyRecords)[number], purpose: "sale" | "sell", n: number): Property {
  const slug = purpose === "sale" ? project.slug : `${project.slug}-sell`;
  const centre = areaCentre(project.areaSlug);
  const unit = project.unit as SampleUnit;
  const intent = purpose === "sell" ? "Sample seller guide for" : "Sample apartment at";
  return {
    id: `${purpose}-${project.slug}`,
    slug,
    ref: String(n).padStart(3, "0"),
    title: { en: project.name },
    summary: { en: `${intent} ${project.name} by ${project.developer} in ${project.locality}. ${unit.priceLabel} for a ${unit.bedrooms} BHK of ${unit.carpetSqFt.toLocaleString("en-IN")} sq ft.` },
    description: { en: unit.description },
    purpose,
    price: unit.price,
    currency: "INR",
    type: "apartment",
    style: "contemporary",
    bedrooms: unit.bedrooms,
    bathrooms: unit.bathrooms,
    area: unit.carpetSqFt / SQ_FT_PER_SQ_M,
    floor: unit.floor,
    furnished: unit.furnished,
    completion: unit.completion,
    completionDate: unit.completionDate,
    availability: unit.availability,
    neighborhood: project.areaSlug,
    location: { en: project.locality },
    geo: { x: 0, y: 0, lat: centre?.lat, lng: centre?.lng },
    amenities: unit.amenities,
    images: [{ src: project.image, width: 1536, height: 1024, caption: { en: "AI concept" }, alt: { en: project.imageAlt } }],
    // floorPlan: project.floorPlan as FloorPlan,
    story: { light: { en: "Move the slider to see this photograph from morning through night. The grade is illustrative." } },
    agentId: "",
    developmentId: project.slug,
    featured: true,
    addedAt: "2026-01-01",
    isDemo: false,
    unconfirmed: true,
  };
}

/** Archived comparison guides remain available by their existing URLs. */
export const referenceProperties: Property[] = propertyRecords.flatMap((project, index) => [
  listing(project, "sale", index + 1),
  listing(project, "sell", index + 5),
]);

type SampleListing = {
  slug: string;
  title: string;
  areaSlug: (typeof import("./areas").PUBLIC_AREA_OPTIONS)[number]["slug"];
  type: "apartment" | "land" | "commercial";
  sold?: boolean;
  price: number;
  squareFeet: number;
  summary: string;
  imageAlt: string;
};

const sampleListings: SampleListing[] = [
  { slug: "man-opus", title: "MAN Opus", areaSlug: "mira-road", type: "apartment", price: 11_500_000, squareFeet: 690,
    summary: "MAN Realty lists 1, 1.5 and 2 BHK configurations. The 2 BHK example below uses sample area and pricing. Confirm current inventory with ARK.",
    imageAlt: "AI illustration of an apartment building with balconies" },
  { slug: "borivali-plot", title: "Borivali Plot", areaSlug: "borivali", type: "land", sold: true, price: 86_000_000, squareFeet: 7_500,
    summary: "Example of a sold urban land parcel with street frontage.",
    imageAlt: "AI illustration of a fenced vacant plot with mature trees" },
  { slug: "kandivali-plot", title: "Kandivali Plot", areaSlug: "kandivali", type: "land", sold: true, price: 62_000_000, squareFeet: 5_200,
    summary: "Example of a sold infill plot on a residential street.",
    imageAlt: "AI illustration of a vacant earth plot beside a low wall" },
  { slug: "dahisar-plot", title: "Dahisar Plot", areaSlug: "dahisar", type: "land", sold: true, price: 105_000_000, squareFeet: 9_800,
    summary: "Example of a sold open parcel near an established neighbourhood.",
    imageAlt: "AI illustration of an undeveloped grassy parcel by an urban skyline" },
  { slug: "andheri-business-centre", title: "Andheri Business Centre", areaSlug: "andheri-east", type: "commercial", sold: true, price: 240_000_000, squareFeet: 22_000,
    summary: "Example of a sold standalone office building with a glass façade.",
    imageAlt: "AI illustration of a curved glass office building" },
  { slug: "goregaon-corner-offices", title: "Goregaon Corner Offices", areaSlug: "goregaon-west", type: "commercial", sold: true, price: 390_000_000, squareFeet: 28_500,
    summary: "Example of a sold commercial building in a business district.",
    imageAlt: "AI illustration of a brick and glass commercial building" },
  { slug: "bandra-business-offices", title: "Bandra Business Offices", areaSlug: "bandra", type: "commercial", price: 195_000_000, squareFeet: 18_000,
    summary: "Sample low-rise commercial building with a glazed reception and terrace.",
    imageAlt: "AI illustration of a low-rise office building with floor-to-ceiling glazing" },
  { slug: "borivali-commerce-house", title: "Borivali Commerce House", areaSlug: "borivali", type: "commercial", price: 340_000_000, squareFeet: 25_000,
    summary: "Sample standalone office building with floor plates for multiple tenants.",
    imageAlt: "AI illustration of a white commercial building with vertical sun fins" },
  { slug: "malad-business-square", title: "Malad Business Square", areaSlug: "malad-west", type: "commercial", price: 155_000_000, squareFeet: 15_500,
    summary: "Sample mid-rise office building with a landscaped entrance.",
    imageAlt: "AI illustration of a glass commercial building with landscaping" },
];

export const catalogueProperties: Property[] = sampleListings.map((sample, index) => {
  const centre = areaCentre(sample.areaSlug);
  const apartment = sample.type === "apartment";
  return {
    id: `sample-${sample.slug}`,
    slug: sample.slug,
    ref: String(index + 1).padStart(3, "0"),
    title: { en: sample.title },
    summary: { en: sample.summary },
    description: { en: `${sample.summary} The image, dimensions and amounts are illustrative. ${apartment ? "Actual availability is unverified." : "The building or parcel and its sale status are fictional."}` },
    purpose: sample.sold ? "sell" : "sale",
    price: sample.price,
    currency: "INR",
    type: sample.type,
    style: "contemporary",
    bedrooms: apartment ? 2 : 0,
    bathrooms: apartment ? 2 : 0,
    area: sample.squareFeet / SQ_FT_PER_SQ_M,
    furnished: apartment ? "semi" : "na",
    completion: "ready",
    availability: sample.sold ? "sold" : "available",
    neighborhood: sample.areaSlug,
    location: { en: apartment ? "Mira Road, Mumbai Metropolitan Region" : `${centre?.name ?? "Mumbai"}, Mumbai` },
    geo: { x: 0, y: 0, lat: centre?.lat, lng: centre?.lng },
    amenities: apartment ? ["gym", "elevator", "security"] : sample.type === "commercial" ? ["parking", "elevator", "security"] : [],
    images: [{ src: `/images/catalogue/${sample.slug}.webp`, width: 480, height: 320, alt: { en: sample.imageAlt }, caption: { en: "AI illustration" } }],
    floorPlan: apartment ? makeFloorPlan(2, 2, 1) : undefined,
    agentId: "",
    featured: apartment,
    addedAt: "2026-12-18",
    isDemo: true,
  };
});
