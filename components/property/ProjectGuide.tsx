import Link from "next/link";
import type { FeaturedDevelopment } from "@/lib/api/developments";
import { listFeaturedDevelopments } from "@/lib/api/developments";
import { research } from "@/data/projects/research";
import { AtlasImage } from "@/components/ui/AtlasImage";
import type { Property } from "@/lib/api/types";
import { ExpandConcept, PrimaryActions, UtilityActions } from "./PropertyActions";
import { LightStudy } from "./LightStudy";

export function ProjectGuide({ project, selling, property }: { project: FeaturedDevelopment; selling: boolean; property: Property }) {
  const info = research[project.slug];
  const conflicted = project.slug === "salasar-kasturi-solitaire";
  const paths = listFeaturedDevelopments().filter(item => item.slug !== project.slug);
  return (
    <article className="wrap pb-20 pt-12">
      <header className="mb-8 grid gap-4">
        <p className="annot !text-copper">{selling ? "Seller guide" : "Buyer guide"} · Residential apartments</p>
        <h1 className="display h-xl text-balance">{project.name}</h1>
        <p className="text-lg">{project.developer} · {project.locality}{conflicted && " (verify address)"}</p>
      </header>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.8fr)_minmax(20rem,1fr)] lg:gap-14">
        <div className="grid min-w-0 gap-8">
          <figure>
            <div className="relative aspect-[3/2]">
              <AtlasImage src={project.image} fill priority alt={project.imageAlt} sizes="(min-width:1024px) 58vw, 94vw" className="object-cover" />
              <ExpandConcept />
            </div>
            <figcaption className="mt-2 text-sm text-soft">AI interior concept. The layout, finishes and view are illustrative.</figcaption>
          </figure>
          <p className="text-xl leading-relaxed">{selling ? "Before setting a price, gather your registered area schedule, recent society dues and handover documents. Compare resales in the same wing and floor band." : info.description}</p>
          <section className="grid gap-4 border-t border-line pt-6">
            <h2 className="display h-md">Around {project.area}</h2>
            <p>{info.address}</p>
            <p className="text-soft">{info.nearby}</p>
            <div className="flex flex-wrap gap-5 underline underline-offset-4">
              <a href={info.profile} target="_blank" rel="noopener noreferrer">Housing.com project profile</a>
              {!conflicted && <a href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(project.name + " " + info.address)} target="_blank" rel="noopener noreferrer">Search Google Maps</a>}
            </div>
          </section>
          <section className="grid gap-4 border-t border-line pt-6">
            <h2 className="display h-md">What to verify</h2>
            <p>Request the registered plan and a dated cost sheet for the exact flat. The following details remain unconfirmed.</p>
            <ul className="grid list-disc gap-2 ps-5 text-soft">
              <li>Wing, floor and total floors, bedrooms, bathrooms, balconies and furnishing</li>
              <li>Carpet area, built-up area, super built-up area and contract saleable area, each in sq ft</li>
              <li>Ownership, age, availability, possession date, parking and access to amenities</li>
            </ul>
            <a className="underline underline-offset-4" href={project.sourceUrl} target="_blank" rel="noopener noreferrer">Review {project.developer}’s project information</a>
          </section>
          <UtilityActions />
        </div>
        <aside className="row-start-2 grid min-w-0 gap-5 border border-line bg-surface p-5 sm:p-7 lg:col-start-2 lg:row-start-1">
          <div>
            <p className="annot">Owner asking price</p>
            <p className="display h-md mt-2">Price on request</p>
            <p className="mt-2 text-sm text-soft">Unit rate and comparison pending a quote and matching area basis.</p>
          </div>
          <section className="grid gap-3 border-y border-line py-5">
            <h2 className="display h-sm">{info.area} rates</h2>
            <p className="annot">₹ per sq ft · 17 Dec 2026</p>
            {conflicted && <strong>West only. Project location disputed.</strong>}
            <a href={info.housing} className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">Housing.com average</a>
            <p><strong className="num text-xl">₹{info.average}</strong> · ₹{info.range} range</p>
            <a href={info.square} className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">Square Yards asking average</a>
            <strong className="num text-xl">₹{info.asking}</strong>
            <p className="text-sm text-soft">Locality estimates only. Portals use different samples and may use different area definitions.</p>
          </section>
          <PrimaryActions stacked />
          <p className="text-sm text-soft">Preview forms only. No messages or appointments are sent.</p>
        </aside>
      </div>
      <div className="mt-12 border-t border-line pt-10">
        <LightStudy property={property} num="01" />
      </div>
      <nav aria-label="Explore other projects" className="mt-12 flex flex-wrap gap-4 border-t border-line pt-8">
        {paths.map(item => <Link className="btn btn-sm" key={item.slug} href={"/properties/" + item.slug + (selling ? "-sell" : "")}>{item.name}</Link>)}
      </nav>
    </article>
  );
}
