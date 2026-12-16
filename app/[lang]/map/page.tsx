import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPage } from "@/components/projects/MapPage";
import { href, isLocale } from "@/lib/i18n/config";

export async function generateMetadata({ params }: PageProps<"/[lang]/map">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: "Map", description: "Projects in Bhayandar, Mira Road, Borivali and Kandivali.", alternates: { canonical: href(lang, "/map") } };
}

export default async function Page({ params }: PageProps<"/[lang]/map">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <>
      <header className="wrap pt-10 pb-4">
        <h1 className="display h-lg">Map</h1>
      </header>
      <div className="wrap pb-16">
        <Suspense fallback={<div className="h-[70dvh] animate-pulse bg-paper2" aria-busy="true" />}>
          <MapPage />
        </Suspense>
      </div>
      {/* parked: sample listing explorer and pins outside the four areas.
      <ListingsExperience areas={areas} variant="explorer" />
      */}
    </>
  );
}
