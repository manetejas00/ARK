"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useApp } from "@/components/providers/AppProvider";

/** next/link for a public path. English is the root, so <LocLink to="/buy"> is /buy. */
export function LocLink({ to, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { to: string }) {
  const { href } = useApp();
  return <Link href={href(to)} {...rest} />;
}
