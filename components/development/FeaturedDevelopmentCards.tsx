import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";
import { CompareButton } from "@/components/property/PropertyBits";
import { href, type Locale } from "@/lib/i18n/config";
import type { FeaturedDevelopment } from "@/lib/api/developments";

export function FeaturedDevelopmentCards({ items, lang }: { items: FeaturedDevelopment[]; lang: Locale }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((project) => (
        <li key={project.slug} className="flex flex-col items-start gap-3 border border-line bg-surface p-5 sm:p-7">
          <p className="annot !text-copper">{project.locality}</p>
          <h2 className="display h-md">{project.name}</h2>
          <p className="text-soft">{project.developer}</p>
          <div className="mt-auto flex flex-wrap items-center gap-2">
            <Link href={href(lang, `/properties/${project.slug}`)} className="btn btn-sm">
              <span>View project<span className="sr-only">: {project.name}</span></span><Arrow />
            </Link>
            <CompareButton id={`sale-${project.slug}`} label />
          </div>
        </li>
      ))}
    </ul>
  );
}
