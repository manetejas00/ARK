import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/SectionHead";
import { publicAreas } from "@/data/projects/areas";
import { listProperties } from "@/lib/api/properties";
import { serializeQuery } from "@/lib/search";
import { PropertyCard } from "@/components/property/PropertyCard";
import type { Property, Purpose } from "@/lib/api/types";
import { getDictionary } from "@/lib/i18n";
import { href, isLocale, tr, type Locale } from "@/lib/i18n/config";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";
import { ListingsExperience } from "./ListingsExperience";

type Kind = "all" | "buy" | "rent" | "sell";
const PURPOSE: Record<Kind, Purpose | undefined> = { all: undefined, buy: "sale", rent: "rent", sell: "sell" };
const PATH: Record<Kind, string> = { all: "properties", buy: "buy", rent: "rent", sell: "sell" };

export async function listingsMetadata(langParam: string, kind: Kind): Promise<Metadata> {
  if (!isLocale(langParam)) return {};
  const t = getDictionary(langParam);
  const title = kind === "buy" ? t.listings.titleBuy : kind === "rent" ? t.listings.titleRent : kind === "sell" ? "Properties to sell" : t.nav.listings;
  const path = PATH[kind];
  return pageMetadata({ lang: langParam, title, description: t.listings.intro, path: `/${path}` });
}

/** Server-rendered first page shown until the interactive listings hydrate (keeps LCP out of the JS critical path). */
function Fallback({ items }: { items: Property[] }) {
  return (
    <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-8 pb-16 opacity-70 lg:grid-cols-[290px_minmax(0,1fr)]" aria-busy="true">
      <div className="hidden lg:block" aria-hidden />
      <div className="mt-[4.5rem] grid min-w-0 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((p, i) => <PropertyCard key={p.id} p={p} priority={i < 3} />)}
      </div>
    </div>
  );
}

export async function ListingsShell({ langParam, kind }: { langParam: string; kind: Kind }) {
  if (!isLocale(langParam)) notFound();
  const lang: Locale = langParam;
  const t = getDictionary(lang);
  // parked: sample neighbourhood essays are not the public location filter.
  // const areas = await listNeighborhoods();
  const areas = publicAreas;
  const first = await listProperties({ purpose: PURPOSE[kind], pageSize: 12 });
  const initialKey = serializeQuery({ purpose: PURPOSE[kind], page: 1, pageSize: 12 }).toString();
  const title = kind === "buy" ? t.listings.titleBuy : kind === "rent" ? t.listings.titleRent : kind === "sell" ? "Properties to sell" : t.listings.title;
  const path = `/${PATH[kind]}`;
  const crumbs: [string, string][] = [[t.nav.home, href(lang, "/")], [title, href(lang, path)]];
  return (
    <>
      <JsonLd data={[
        breadcrumbJsonLd(crumbs),
        itemListJsonLd(title, first.items.map((property) => ({ name: tr(property.title, lang), path: href(lang, `/properties/${property.slug}`) }))),
      ]} />
      <Breadcrumbs label={t.property.breadcrumb} items={crumbs.map(([name, href]) => ({ name, href }))} />
      <PageHeader eyebrow={t.listings.eyebrowAll} title={title} intro={first.items.some(p => p.unconfirmed) ? "Browse by locality. A BHK filter matches only configurations the project already states. Budget and size filters skip projects whose price or area is unconfirmed." : t.listings.intro} />
      <Suspense fallback={<Fallback items={first.items} />}>
        <ListingsExperience areas={areas} lockPurpose={PURPOSE[kind]} initial={{ key: initialKey, data: first }} />
      </Suspense>
    </>
  );
}
