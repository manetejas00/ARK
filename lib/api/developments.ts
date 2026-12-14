import { developments as demo } from "@/data/demo/developments";
import { featuredDevelopments } from "@/data/projects/featured-developments";
import { isRemote, remoteGet } from "./remote";
import type { Development } from "./types";

export async function listDevelopments(): Promise<Development[]> {
  if (isRemote()) return remoteGet<Development[]>("/developments");
  return demo;
}
export async function getDevelopment(slug: string): Promise<Development | null> {
  return (await listDevelopments()).find((d) => d.slug === slug) ?? null;
}

export type { FeaturedDevelopment } from "@/data/projects/featured-developments";

export function listFeaturedDevelopments() {
  return isRemote() ? [] : featuredDevelopments;
}

export function getFeaturedDevelopment(slug: string) {
  return listFeaturedDevelopments().find((project) => project.slug === slug);
}

export async function listPublicDevelopmentSlugs() {
  const featured = listFeaturedDevelopments();
  return featured.length ? featured.map(({ slug }) => slug) : (await listDevelopments()).map(({ slug }) => slug);
}
