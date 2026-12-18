"use client";

import { useState } from "react";
import Link from "next/link";
import { AddToCompare } from "@/components/projects/AddToCompare";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectMap } from "@/components/projects/ProjectMap";
import { InquiryForm } from "@/components/forms/forms";
import { useApp } from "@/components/providers/AppProvider";
import { PUBLIC_AREA_OPTIONS } from "@/data/projects/areas";
import { PROJECT_COMPARE_ROWS, type Project } from "@/data/projects/featured-developments";

export function DiscoveryHome({ projects }: { projects: Project[] }) {
  const { href, lang } = useApp();
  const [area, setArea] = useState<string>("all");
  const shown = area === "all" ? projects : projects.filter((project) => project.areaSlug === area);
  const previewRows = PROJECT_COMPARE_ROWS.slice(0, 4);

  return (
    <>
      <section className="wrap pt-14 pb-8 md:pt-20">
        <h1 className="display h-xl max-w-[14ch] text-balance">Residential projects in four Mumbai areas.</h1>
        <p className="mt-5 max-w-[46ch] text-lg text-soft">Bhayandar, Mira Road, Borivali and Kandivali. Missing facts stay marked until the developer confirms them.</p>
      </section>

      <section className="wrap pb-12" aria-label="Areas">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PUBLIC_AREA_OPTIONS.map((option) => (
            <div key={option.slug} className="border border-line bg-surface p-4">
              <button type="button" className="display h-sm text-start" aria-pressed={area === option.slug} onClick={() => setArea(area === option.slug ? "all" : option.slug)}>
                {option.name}
              </button>
              <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                <Link href={`${href("/properties")}?neighborhood=${option.slug}`} className="underline-offset-4 hover:underline">Properties</Link>
                <Link href={`${href("/rent")}?neighborhood=${option.slug}`} className="underline-offset-4 hover:underline">Rent</Link>
                <Link href={`${href("/properties")}?neighborhood=${option.slug}`} className="underline-offset-4 hover:underline">All listings</Link>
                <Link href={`${href("/map")}?area=${option.slug}`} className="underline-offset-4 hover:underline">Map</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="wrap section" aria-labelledby="featured-projects">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h2 id="featured-projects" className="display h-lg">Featured projects</h2>
          <Link href={href("/developments")} className="btn btn-sm">All projects</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {shown.map((project) => <ProjectCard key={project.slug} project={project} lang={lang} />)}
        </div>
      </section>

      <section className="wrap section border-t border-line" aria-labelledby="compare-preview">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h2 id="compare-preview" className="display h-lg">Compare projects</h2>
          <Link href={href("/compare")} className="btn btn-sm">Open comparison</Link>
        </div>
        <div className="overflow-x-auto border border-line">
          <table className="w-full min-w-[36rem] border-collapse text-sm">
            <thead>
              <tr>
                <th className="border-b border-line p-3 text-start"> </th>
                {shown.map((project) => (
                  <th key={project.slug} className="border-b border-s border-line p-3 text-start">
                  {project.name}
                  <div className="mt-2"><AddToCompare slug={project.slug} name={project.name} /></div>
                </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {previewRows.map((row) => {
                const values = shown.map((project) => String(project[row.key]));
                const differs = new Set(values).size > 1;
                return (
                  <tr key={row.key} className={differs ? "bg-paper2" : undefined}>
                    <th scope="row" className="border-t border-line p-3 text-start font-medium text-soft">{row.label}</th>
                    {values.map((value, index) => <td key={shown[index].slug} className="border-s border-t border-line p-3">{value}</td>)}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="wrap section border-t border-line" aria-labelledby="home-map">
        <h2 id="home-map" className="display h-lg mb-6">Map</h2>
        <ProjectMap projects={shown} />
      </section>

      <section className="wrap section border-t border-line" aria-labelledby="home-enquire">
        <h2 id="home-enquire" className="display h-lg">Enquire</h2>
        <p className="mt-3 max-w-[48ch] text-soft">The form checks your details. It does not send email, and nothing is delivered to an agent.</p>
        <div className="mt-6 max-w-xl">
          <InquiryForm kind="contact" />
        </div>
      </section>
    </>
  );
}
