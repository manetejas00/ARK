import { publicAreas } from "@/data/projects/areas";
import { catalogueProperties } from "@/data/projects/catalogue-properties";
import { isRemote, remoteGet } from "./remote";
import type { Neighborhood } from "./types";
// parked: sample localities Bandra West, Juhu, Powai, Worli, Matunga, Chembur and Malabar Hill.
// import { neighborhoods as demo } from "@/data/demo/neighborhoods";

export interface LocationOption {
  slug: string;
  name: Neighborhood["name"];
  count: number;
}

export async function listNeighborhoods(): Promise<Neighborhood[]> {
  if (isRemote()) return remoteGet<Neighborhood[]>("/neighborhoods");
  return publicAreas;
}

export async function getNeighborhood(slug: string): Promise<Neighborhood | null> {
  return (await listNeighborhoods()).find((n) => n.slug === slug) ?? null;
}

/** Flat list used by location pickers, with listing counts. */
export async function listLocations(): Promise<LocationOption[]> {
  if (isRemote()) return remoteGet<LocationOption[]>("/locations");
  return publicAreas.map((n) => ({ slug: n.slug, name: n.name, count: catalogueProperties.filter((p) => p.neighborhood === n.slug).length }));
}
