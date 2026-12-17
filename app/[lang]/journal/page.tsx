import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JournalIndex } from "@/components/pages/JournalIndex";
import { PageHeader } from "@/components/ui/SectionHead";
import { listArticles } from "@/lib/api/articles";
import { getDictionary } from "@/lib/i18n";
import { href, isLocale } from "@/lib/i18n/config";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/journal">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const m = getDictionary(lang).pages.journal.meta;
  return pageMetadata({ lang, title: m.title, description: m.description, path: "/journal" });
}

export default async function JournalPage({ params }: PageProps<"/[lang]/journal">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const p = t.pages.journal;
  const articles = await listArticles();
  const crumbs: [string, string][] = [[t.nav.home, href(lang, "/")], [p.title, href(lang, "/journal")]];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs label={t.property.breadcrumb} items={crumbs.map(([name, href]) => ({ name, href }))} />
      <PageHeader eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
      <JournalIndex articles={articles} />
    </>
  );
}
