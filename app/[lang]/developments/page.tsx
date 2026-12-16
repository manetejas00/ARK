import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { href, isLocale } from "@/lib/i18n/config";

export async function generateMetadata({ params }: PageProps<"/[lang]/developments">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: "Buy",
    alternates: { canonical: href(lang, "/buy") },
    // parked: locale-prefixed hreflang. languages: { en: "/en/developments" }
  };
}

export default async function DevelopmentsPage({ params }: PageProps<"/[lang]/developments">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  redirect(href(lang, "/buy"));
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
