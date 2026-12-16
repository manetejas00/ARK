"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "@/components/providers/AppProvider";
import { PROJECT_COMPARE_ROWS, featuredDevelopments } from "@/data/projects/featured-developments";

export function ProjectCompare() {
  const { href, projectCompare, toggleProject, clearProjects } = useApp();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const selected = (ready ? projectCompare : [])
    .map((slug) => featuredDevelopments.find((project) => project.slug === slug))
    .filter((project) => project !== undefined);

  if (!selected.length) {
    return (
      <div className="wrap pb-20">
        <p className="max-w-[46ch] text-soft">Nothing to compare yet. Add up to three projects from a project card. The selection stays in this browser.</p>
        <Link href={href("/developments")} className="btn mt-6">View projects</Link>
      </div>
    );
  }

  return (
    <div className="wrap pb-20">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-soft">{selected.length} of 3 selected. This selection stays in this browser.</p>
        <button type="button" className="btn btn-sm" onClick={clearProjects}>Clear comparison</button>
      </div>
      <div className="overflow-x-auto border border-line">
        <table className="w-full min-w-[40rem] border-collapse text-sm">
          <thead>
            <tr className="bg-surface">
              <th className="border-b border-line p-3 text-start font-medium"> </th>
              {selected.map((project) => (
                <th key={project.slug} className="border-b border-s border-line p-3 text-start font-medium">
                  <Link href={href(`/developments/${project.slug}`)} className="display h-sm underline-offset-4 hover:underline">{project.name}</Link>
                  <button type="button" className="mt-2 block text-sm text-soft underline-offset-4 hover:underline" onClick={() => toggleProject(project.slug)}>Remove</button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PROJECT_COMPARE_ROWS.map((row) => {
              const values = selected.map((project) => String(project[row.key]));
              const differs = new Set(values).size > 1;
              return (
                <tr key={row.key} className={differs ? "bg-paper2" : "bg-surface"}>
                  <th scope="row" className="border-t border-line p-3 text-start font-medium text-soft">{row.label}</th>
                  {values.map((value, index) => (
                    <td key={selected[index].slug} className="border-s border-t border-line p-3">{value}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
