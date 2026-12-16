import type { Property } from "@/lib/api/types";
import { areaCentre } from "./areas";
import { featuredDevelopments } from "./featured-developments";

const CONFIRM = "Confirm with developer";

function listing(project: (typeof featuredDevelopments)[number], purpose: "sale" | "sell", n: number): Property {
  const slug = purpose === "sale" ? project.slug : `${project.slug}-sell`;
  const centre = areaCentre(project.areaSlug);
  const lng = centre ? centre.lng + (purpose === "sell" ? 0.008 : 0) : undefined;
  return {
    id: `${purpose}-${project.slug}`,
    slug,
    ref: String(n).padStart(3, "0"),
    title: { en: project.name },
    summary: { en: `${project.name} by ${project.developer} in ${project.locality}.${project.bhk === CONFIRM ? "" : ` ${project.bhk}.`} ${CONFIRM}.` },
    description: { en: `${project.name} by ${project.developer} in ${project.locality}. ${CONFIRM}.` },
    purpose,
    price: 0,
    currency: "INR",
    type: "apartment",
    style: "contemporary",
    bedrooms: 0,
    bathrooms: 0,
    area: 0,
    furnished: "na",
    completion: "ready",
    availability: "available",
    neighborhood: project.areaSlug,
    location: { en: project.locality },
    geo: { x: 0, y: 0, lat: centre?.lat, lng },
    amenities: [],
    images: [{ src: project.image, width: 1600, height: 1000, alt: { en: project.imageAlt } }],
    story: { light: { en: "Move the slider to see this photograph from morning through night. Confirm the building's daylight with the developer." } },
    agentId: "",
    developmentId: project.slug,
    featured: true,
    addedAt: "2026-01-01",
    isDemo: false,
    unconfirmed: true,
  };
}

/** The four verified projects, listed once to buy and once to sell. */
export const catalogueProperties: Property[] = featuredDevelopments.flatMap((project, index) => [
  listing(project, "sale", index + 1),
  listing(project, "sell", index + 5),
]);
