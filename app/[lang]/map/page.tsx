import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ListingsExperience } from "@/components/listings/ListingsExperience";
import { listNeighborhoods } from "@/lib/api/locations";
import { listProperties } from "@/lib/api/properties";
import { serializeQuery } from "@/lib/search";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { getDictionary } from "@/lib/i18n";
import { href, isLocale } from "@/lib/i18n/config";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/map">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata({
    lang,
    title: "Map",
    description: "Explore properties across the Mumbai region.",
    path: "/map",
  });
}

export default async function Page({ params }: PageProps<"/[lang]/map">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const [first, areas] = await Promise.all([listProperties({ pageSize: 100 }), listNeighborhoods()]);
  const sample = first.items.some((p) => p.isDemo);
  const crumbs: [string, string][] = [[t.nav.home, href(lang, "/")], ["Map", href(lang, "/map")]];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs label={t.property.breadcrumb} items={crumbs.map(([name, href]) => ({ name, href }))} />
      <header className="wrap pt-10 pb-4">
        <h1 className="display h-lg">Map</h1>
        {sample && <p className="mt-4 max-w-[62ch] text-soft">Sample property pins show approximate neighbourhood locations.</p>}
      </header>
      <div className="wrap pb-16">
        <Suspense fallback={<div className="h-[70dvh] animate-pulse bg-paper2" aria-busy="true" />}>
          <ListingsExperience areas={areas} variant="explorer" sampleCatalogue={sample} initial={{ key: serializeQuery({ pageSize: 100 }).toString(), data: first }} />
        </Suspense>
      </div>
      {/* parked: sample listing explorer and pins outside the four areas.
      <ListingsExperience areas={areas} variant="explorer" />
      */}
    </>
  );
}
