"use client";

import { useSearchParams } from "next/navigation";
import { ProjectMap } from "@/components/projects/ProjectMap";

export function MapPage() {
  const area = useSearchParams().get("area") ?? "";
  return <ProjectMap initialArea={area} />;
}
