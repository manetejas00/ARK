import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MortgageCalculator } from "@/components/finance/MortgageCalculator";
import { PageHeader } from "@/components/ui/SectionHead";
import { getDictionary } from "@/lib/i18n";
import { href, isLocale } from "@/lib/i18n/config";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, howToJsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/mortgage-calculator">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata({ lang, title: t.nav.mortgage, description: t.mortgage.intro, path: "/mortgage-calculator" });
}

export default async function Page({ params }: PageProps<"/[lang]/mortgage-calculator">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const crumbs: [string, string][] = [[t.nav.home, href(lang, "/")], [t.nav.mortgage, href(lang, "/mortgage-calculator")]];
  const steps = [
    { name: t.mortgage.price, text: "Enter the property price you want to test." },
    { name: t.mortgage.down, text: "Enter the down payment. It cannot exceed the price." },
    { name: t.mortgage.rate, text: "Set the annual interest rate and the loan term in years." },
    { name: t.mortgage.monthly, text: "Read the estimated monthly payment. Additional monthly costs are added on top of the loan payment." },
  ];
  const quote = t.pages.faq.items[4];
  return (
    <>
      <JsonLd data={[
        breadcrumbJsonLd(crumbs),
        howToJsonLd({ name: "How to estimate a monthly mortgage payment", description: `${t.mortgage.intro} ${t.mortgage.disclaimer}`, steps }),
        faqJsonLd([quote]),
      ]} />
      <Breadcrumbs label={t.property.breadcrumb} items={crumbs.map(([name, href]) => ({ name, href }))} />
      <PageHeader eyebrow={t.mortgage.eyebrow} title={t.mortgage.title} intro={t.mortgage.intro} />
      <section className="wrap pb-8" aria-labelledby="mortgage-steps">
        <h2 id="mortgage-steps" className="display h-sm">How do you estimate a monthly payment?</h2>
        <p className="mt-4 max-w-[62ch] leading-relaxed text-soft">{t.mortgage.formula}</p>
        <ol className="mt-4 grid max-w-[62ch] list-decimal gap-2 ps-5 text-soft">
          {steps.map((step) => <li key={step.name}><span className="text-ink">{step.name}.</span> {step.text}</li>)}
        </ol>
      </section>
      <div className="wrap pb-8"><MortgageCalculator /></div>
      <section className="wrap pb-16" aria-labelledby="mortgage-quote">
        <h2 id="mortgage-quote" className="display h-sm">{quote.q}</h2>
        <p className="mt-4 max-w-[62ch] leading-relaxed text-soft">{quote.a}</p>
      </section>
    </>
  );
}
