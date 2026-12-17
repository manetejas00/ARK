import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalDoc } from "@/components/pages/LegalDoc";
import { getDictionary } from "@/lib/i18n";
import { href, isLocale } from "@/lib/i18n/config";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const m = getDictionary(lang).pages.legal.privacy.meta;
  return pageMetadata({ lang, title: m.title, description: m.description, path: "/privacy" });
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const l = t.pages.legal;
  const d = l.privacy;
  const crumbs: [string, string][] = [[t.nav.home, href(lang, "/")], [d.title, href(lang, "/privacy")]];
  return (
    <>
    <JsonLd data={breadcrumbJsonLd(crumbs)} />
    <Breadcrumbs label={t.property.breadcrumb} items={crumbs.map(([name, href]) => ({ name, href }))} />
    <LegalDoc eyebrow={d.eyebrow} title={d.title} intro={d.intro} banner={l.demoBanner} tocTitle={l.tocTitle}
      updatedLabel={t.pages.updatedLabel} updated={l.updated} sections={d.sections} />
    </>
  );
}
