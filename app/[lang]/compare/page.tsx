import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompareStudio } from "@/components/listings/CompareStudio";
import { PageHeader } from "@/components/ui/SectionHead";
import { href, isLocale } from "@/lib/i18n/config";

export async function generateMetadata({ params }: PageProps<"/[lang]/compare">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: "Compare projects", description: "Compare up to three projects. The selection stays in this browser.", robots: { index: false }, alternates: { canonical: href(lang, "/compare") } };
}

export default async function Page({ params }: PageProps<"/[lang]/compare">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <>
      <PageHeader title="Compare" intro="Add up to three properties from Buy, Sell or a property page. The selection stays in this browser." />
      <CompareStudio />
      {/* parked: separate project comparison. Buy, Sell and property pages use the property comparison.
      <ProjectCompare />
      */}
    </>
  );
}
