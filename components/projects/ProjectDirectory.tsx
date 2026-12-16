"use client";

import { useSearchParams } from "next/navigation";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { PUBLIC_AREA_OPTIONS } from "@/data/projects/areas";
import type { Project } from "@/data/projects/featured-developments";
import type { Locale } from "@/lib/i18n/config";
import Link from "next/link";
import { useApp } from "@/components/providers/AppProvider";

export function ProjectDirectory({ items, lang }: { items: Project[]; lang: Locale }) {
  const sp = useSearchParams();
  const { href } = useApp();
  const area = sp.get("area") ?? "";
  const shown = area ? items.filter((project) => project.areaSlug === area) : items;

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap gap-2" aria-label="Location">
        <Link href={href("/developments")} className="chip" aria-pressed={area === ""}>All four areas</Link>
        {PUBLIC_AREA_OPTIONS.map((option) => (
          <Link key={option.slug} href={`${href("/developments")}?area=${option.slug}`} className="chip" aria-pressed={area === option.slug}>{option.name}</Link>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {shown.map((project) => <ProjectCard key={project.slug} project={project} lang={lang} />)}
      </div>
      {!shown.length && <p className="text-soft">No projects in this area yet.</p>}
    </div>
  );
}
