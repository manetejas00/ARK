"use client";

import { useHydrated } from "@/lib/hooks";
import { useApp } from "@/components/providers/AppProvider";

export function AddToCompare({ slug, name }: { slug: string; name: string }) {
  const { projectCompare, toggleProject } = useApp();
  const ready = useHydrated();
  const on = ready && projectCompare.includes(slug);
  return (
    <button type="button" className="btn btn-sm" aria-pressed={on} onClick={() => toggleProject(slug)}>
      {on ? "In comparison" : "Add to comparison"}
      <span className="sr-only">: {name}</span>
    </button>
  );
}
