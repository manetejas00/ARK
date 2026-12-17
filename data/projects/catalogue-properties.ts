import type { Property } from "@/lib/api/types";
import { areaCentre } from "./areas";
import { featuredDevelopments } from "./featured-developments";

function listing(project: (typeof featuredDevelopments)[number], purpose: "sale" | "sell", n: number): Property {
  const slug = purpose === "sale" ? project.slug : `${project.slug}-sell`;
  const centre = areaCentre(project.areaSlug);
  const intent = purpose === "sell" ? "Prepare to sell a home" : "Explore apartments";
  return {
    id: `${purpose}-${project.slug}`,
    slug,
    ref: String(n).padStart(3, "0"),
    title: { en: project.name },
    summary: { en: `${intent} at ${project.name} by ${project.developer} in ${project.locality}. Review locality rates and confirm unit details.` },
    description: { en: `${project.name} by ${project.developer} in ${project.locality}. Confirm with developer.` },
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
    geo: { x: 0, y: 0, lat: centre?.lat, lng: centre?.lng },
    amenities: [],
    images: [{ src: project.image, width: 1536, height: 1024, caption: { en: "AI concept" }, alt: { en: project.imageAlt } }],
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
