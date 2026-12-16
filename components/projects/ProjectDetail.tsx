import Link from "next/link";
import { AddToCompare } from "@/components/projects/AddToCompare";
import { PROJECT_COMPARE_ROWS, type Project } from "@/data/projects/featured-developments";
import { href, type Locale } from "@/lib/i18n/config";

export function ProjectDetail({ project, lang }: { project: Project; lang: Locale }) {
  return (
    <article className="wrap py-10 md:py-16">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-soft">
        <Link href={href(lang, "/developments")} className="underline-offset-4 hover:underline">Projects</Link>
        <span aria-hidden> / </span>
        <span className="text-ink">{project.name}</span>
      </nav>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
        <img src={project.image} alt={project.imageAlt} width={1200} height={800} className="w-full border border-line bg-surface" />
        <div>
          <p className="text-sm text-soft">{project.locality}</p>
          <h1 className="display h-lg mt-2 text-balance">{project.name}</h1>
          <p className="mt-2 text-lg">{project.developer}</p>
          <dl className="mt-6 grid gap-3">
            {PROJECT_COMPARE_ROWS.map((row) => (
              <div key={row.key} className="grid grid-cols-[11rem_minmax(0,1fr)] gap-3 border-t border-line py-3 text-sm">
                <dt className="text-soft">{row.label}</dt>
                <dd>{String(project[row.key])}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6">
            <AddToCompare slug={project.slug} name={project.name} />
          </div>
        </div>
      </div>
    </article>
  );
}
