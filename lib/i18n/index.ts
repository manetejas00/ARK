import type { Locale } from "./config";
import { en, type Dict } from "./dictionaries/en";

export type { Dict };
const dictionaries: Record<Locale, Dict> = { en };
export const getDictionary = (locale: Locale): Dict => dictionaries[locale];

/** Replace {placeholders}: fmt("{n} results", { n: 3 }). */
export const fmt = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
