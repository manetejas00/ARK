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

/** The four verified projects, listed once to buy and once to sell. */
export const catalogueProperties: Property[] = propertyRecords.flatMap((project, index) => [
  listing(project, "sale", index + 1),
  listing(project, "sell", index + 5),
]);
