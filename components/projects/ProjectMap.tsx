"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MapView } from "@/components/atlas/MapView";
import { useApp } from "@/components/providers/AppProvider";
import { PUBLIC_AREA_OPTIONS } from "@/data/projects/areas";
import { featuredDevelopments, type Project } from "@/data/projects/featured-developments";

function hasNumber(value: string) {
  const digits = value.replace(/[^\d.]/g, "");
  return digits.length > 0 && Number.isFinite(Number(digits));
}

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
      if (minN === undefined && maxN === undefined) return true;
      if (!hasNumber(project.startingPrice)) return true;
      const price = Number(project.startingPrice.replace(/[^\d.]/g, ""));
      if (minN !== undefined && price < minN) return false;
      if (maxN !== undefined && price > maxN) return false;
      return true;
    });
  }, [projects, area, min, max]);

  const markers = shown.flatMap((project) => {
    if (!project.coordinates) return [];
    return [{
      id: project.slug,
      x: 0,
      y: 0,
      lat: project.coordinates.lat,
      lng: project.coordinates.lng,
      title: project.name,
      label: project.name,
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
          Minimum budget (₹)
          <input className="field" inputMode="numeric" value={min} onChange={(event) => setMin(event.target.value.replace(/[^\d]/g, ""))} />
        </label>
        <label className="grid gap-1 text-sm">
          Maximum budget (₹)
          <input className="field" inputMode="numeric" value={max} onChange={(event) => setMax(event.target.value.replace(/[^\d]/g, ""))} />
        </label>
      </form>
      <p className="text-sm text-soft">Projects without confirmed coordinates stay in this list and are not pinned. A budget only excludes a project when its starting price is a confirmed number.</p>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)]">
        <MapView className="h-[28rem] w-full border border-line lg:h-[36rem]" markers={markers} areas={[]} interactive controls cluster={false} label="Project map" selectedId={selected} onSelect={setSelected} />
        <div className="grid content-start gap-3">
          {active && (
            <article className="border border-line bg-surface p-4">
              <img src={active.image} alt={active.imageAlt} width={1200} height={800} className="mb-3 aspect-[3/2] w-full object-cover" />
              <h3 className="display h-sm">{active.name}</h3>
              <p className="mt-1 text-sm">{active.developer}</p>
              <p className="mt-1 text-sm text-soft">{active.startingPrice}</p>
              <Link href={href(`/developments/${active.slug}`)} className="btn btn-sm mt-3">View project</Link>
            </article>
          )}
          <ul className="grid gap-2">
            {shown.map((project) => (
              <li key={project.slug} className="border border-line bg-surface p-3">
                <p className="font-medium">{project.name}</p>
                <p className="text-sm text-soft">{project.developer} · {project.locality}</p>
                <p className="text-sm">{project.startingPrice}</p>
                <Link href={href(`/developments/${project.slug}`)} className="mt-2 inline-block text-sm underline-offset-4 hover:underline">View project</Link>
              </li>
            ))}
            {!shown.length && <li className="text-sm text-soft">No projects match these filters.</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}
