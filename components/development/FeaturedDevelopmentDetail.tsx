import Link from "next/link";
import { Chevron } from "@/components/ui/Arrow";
import { href, type Locale } from "@/lib/i18n/config";
import type { FeaturedDevelopment } from "@/lib/api/developments";

export function FeaturedDevelopmentDetail({ project, lang }: { project: FeaturedDevelopment; lang: Locale }) {
  const params = new URLSearchParams({ api: "1", query: `${project.name}, ${project.locality}, Maharashtra` });

  return (
    <article className="wrap grid justify-items-start gap-5 py-12 md:py-20">
      <nav aria-label="Breadcrumb" className="annot flex flex-wrap items-center gap-1">
        <Link href={href(lang, "/developments")}>New developments</Link>
        <Chevron />
        <span aria-current="page">{project.name}</span>
      </nav>
      <p className="annot !text-copper">{project.locality}</p>
      <h1 className="display h-xl text-balance">{project.name}</h1>
      <p className="display h-sm">{project.developer}</p>
      <p className="max-w-xl text-soft">{project.description} Confirm pricing and availability with the developer.</p>
      <div className="flex flex-wrap gap-3">
        <a href={project.sourceUrl} className="btn btn-primary" target="_blank" rel="noopener noreferrer">View project source</a>
        <a href={`https://www.google.com/maps/search/?${params}`} className="btn" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
      </div>
    </article>
  );
}
