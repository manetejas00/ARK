export const locales = ["en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const isLocale = (s: string): s is Locale =>
  (locales as readonly string[]).includes(s);

/** English content field. The envelope matches the property API. */
export type L = { en: string };
export const tr = (v: L | undefined | null, locale: Locale): string =>
  v?.[locale] ?? "";

/** Prefix an internal path with the active locale. */
export const href = (lang: Locale, path = "/"): string =>
  `/${lang}${path === "/" ? "" : path.startsWith("/") ? path : `/${path}`}`;
