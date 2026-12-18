import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { href, isLocale } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/developments">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata({ lang, title: "Properties", path: "/properties", index: false });
}

export default async function DevelopmentsPage({ params }: PageProps<"/[lang]/developments">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  permanentRedirect(href(lang, "/properties"));
  /* parked: the Projects page. Listings are on Buy and Sell.
  return (
    <>
      <PageHeader title="Projects" intro="Residential projects in Bhayandar, Mira Road, Borivali and Kandivali." />
      <div className="wrap pb-24">
        <ProjectDirectory items={featured} lang={lang} />
      </div>
    </>
  );
  */
}
