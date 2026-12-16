export const locales = ["en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const isLocale = (s: string): s is Locale =>
  (locales as readonly string[]).includes(s);

/** English content field. The envelope matches the property API. */
export type L = { en: string };
export const tr = (v: L | undefined | null, locale: Locale): string =>
  v?.[locale] ?? "";

/** Public paths have no locale prefix. English is the root. */
export const href = (lang: Locale, path = "/"): string => {
  const rest = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  void lang;
  // parked: /en segment in the public path. Restore with:
  // return rest === "/" ? `/${lang}` : `/${lang}${rest}`;
  return rest;
};
