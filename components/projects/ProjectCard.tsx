import Link from "next/link";
import { AddToCompare } from "@/components/projects/AddToCompare";
import { href, type Locale } from "@/lib/i18n/config";
import type { Project } from "@/data/projects/featured-developments";

const facts: { key: keyof Project; label: string }[] = [
  { key: "startingPrice", label: "Starting price" },
  { key: "pricePerSqft", label: "Price per sq ft" },
  { key: "bhk", label: "BHK" },
  { key: "carpetArea", label: "Carpet area" },
  { key: "constructionStatus", label: "Construction status" },
  { key: "possession", label: "Possession" },
  { key: "amenities", label: "Amenities" },
  { key: "connectivity", label: "Connectivity" },
  { key: "rera", label: "RERA" },
];

export function ProjectCard({ project, lang }: { project: Project; lang: Locale }) {
  return (
    <article className="flex h-full flex-col border border-line bg-surface">
      <img src={project.image} alt={project.imageAlt} width={1200} height={800} className="aspect-[3/2] w-full border-b border-line object-cover" />
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <p className="text-sm text-soft">{project.locality}</p>
          <h2 className="display h-sm mt-1">{project.name}</h2>
          <p className="mt-1">{project.developer}</p>
        </div>
        <dl className="grid gap-2 text-sm">
          {facts.map((fact) => (
            <div key={fact.key} className="grid grid-cols-[9rem_minmax(0,1fr)] gap-3 border-t border-line pt-2">
              <dt className="text-soft">{fact.label}</dt>
              <dd>{String(project[fact.key])}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <Link href={href(lang, `/developments/${project.slug}`)} className="btn btn-primary btn-sm">
            View project<span className="sr-only">: {project.name}</span>
          </Link>
          <AddToCompare slug={project.slug} name={project.name} />
        </div>
      </div>
    </article>
  );
}
