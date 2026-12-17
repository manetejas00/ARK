"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MapView } from "@/components/atlas/MapView";
import { useApp } from "@/components/providers/AppProvider";
import { PUBLIC_AREA_OPTIONS } from "@/data/projects/areas";
import { catalogueProperties } from "@/data/projects/catalogue-properties";
import { featuredDevelopments, type Project } from "@/data/projects/featured-developments";
import { localityRateRange, rateOverlaps } from "@/lib/search";

export function ProjectMap({ projects = featuredDevelopments, initialArea = "" }: { projects?: Project[]; initialArea?: string }) {
  const { href } = useApp();
  const [area, setArea] = useState(initialArea);
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [selected, setSelected] = useState<string | null>(null);

  const shown = useMemo(() => {
    const minN = min.trim() === "" ? undefined : Number(min);
    const maxN = max.trim() === "" ? undefined : Number(max);
    return projects.filter((project) => {
      if (area && project.areaSlug !== area) return false;
      return rateOverlaps(localityRateRange(project.slug), minN, maxN);
    });
  }, [projects, area, min, max]);

  const markers = shown.flatMap((project) => {
    const property = catalogueProperties.find((item) => item.purpose === "sale" && item.developmentId === project.slug);
    const lat = project.coordinates?.lat ?? property?.geo.lat;
    const lng = project.coordinates?.lng ?? property?.geo.lng;
    if (typeof lat !== "number" || typeof lng !== "number") return [];
    return [{
      id: project.slug,
      x: 0,
      y: 0,
      lat,
      lng,
      title: property?.title.en ?? project.name,
      label: property?.ref ?? project.name,
      kind: "property" as const,
      neighborhood: property?.neighborhood ?? project.areaSlug,
      approximate: !project.coordinates,
    }];
  });

  const active = shown.find((project) => project.slug === selected);

  return (
    <div className="grid gap-4">
      <form className="grid gap-3 border border-line bg-surface p-4 sm:grid-cols-3" onSubmit={(event) => event.preventDefault()}>
        <label className="grid gap-1 text-sm">
          Location
          <select className="field" value={area} onChange={(event) => setArea(event.target.value)}>
            <option value="">All four areas</option>
            {PUBLIC_AREA_OPTIONS.map((option) => <option key={option.slug} value={option.slug}>{option.name}</option>)}
          </select>
        </label>
        <label className="grid gap-1 text-sm">
          Min rate (₹/sq ft)
          <input className="field" inputMode="numeric" value={min} onChange={(event) => setMin(event.target.value.replace(/[^\d]/g, ""))} />
        </label>
        <label className="grid gap-1 text-sm">
          Max rate (₹/sq ft)
          <input className="field" inputMode="numeric" value={max} onChange={(event) => setMax(event.target.value.replace(/[^\d]/g, ""))} />
        </label>
      </form>
      <p className="text-sm text-soft">Each pin is the property in that locality. It marks the locality centre, not the building entrance. The blue dot is your current location. The rate filter uses the published locality range in ₹ per sq ft, not a flat&apos;s price.</p>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)]">
        <MapView className="h-[28rem] w-full border border-line lg:h-[36rem]" markers={markers} areas={[]} interactive controls cluster={false} label="Project map" selectedId={selected} onSelect={setSelected} />
        <div className="grid content-start gap-3">
          {active && (
            <article className="border border-line bg-surface p-4">
              <img src={active.image} alt={active.imageAlt} width={1200} height={800} className="mb-3 aspect-[3/2] w-full object-cover" />
              <h3 className="display h-sm">{active.name}</h3>
              <p className="mt-1 text-sm">{active.developer}</p>
              <p className="mt-1 text-sm text-soft">{active.startingPrice} · {active.bhk} · {active.carpetArea}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link href={href(`/properties/${active.slug}`)} className="btn btn-sm">View property</Link>
                <Link href={href(`/properties/${active.slug}-sell`)} className="btn btn-sm">Seller guide</Link>
              </div>
            </article>
          )}
          <ul className="grid gap-2">
            {shown.map((project) => (
              <li key={project.slug} className="border border-line bg-surface p-3">
                <p className="font-medium">{project.name}</p>
                <p className="text-sm text-soft">{project.developer} · {project.locality}</p>
                <p className="text-sm">{project.startingPrice} · {project.bhk} · {project.carpetArea}</p>
                <Link href={href(`/properties/${project.slug}`)} className="mt-2 inline-block text-sm underline-offset-4 hover:underline">View property</Link>
              </li>
            ))}
            {!shown.length && <li className="text-sm text-soft">No projects match these filters.</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}
