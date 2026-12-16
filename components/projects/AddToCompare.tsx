"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/components/providers/AppProvider";

export function AddToCompare({ slug, name }: { slug: string; name: string }) {
  const { projectCompare, toggleProject } = useApp();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const on = ready && projectCompare.includes(slug);
  return (
    <button type="button" className="btn btn-sm" aria-pressed={on} onClick={() => toggleProject(slug)}>
      {on ? "In comparison" : "Add to comparison"}
      <span className="sr-only">: {name}</span>
    </button>
  );
}
