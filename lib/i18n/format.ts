import type { Locale } from "./config";

export const DEFAULT_CURRENCY = process.env.NEXT_PUBLIC_CURRENCY || "INR";
const numberLocale: Record<Locale, string> = { en: "en-IN" };

export function formatNumber(n: number, locale: Locale, opts?: Intl.NumberFormatOptions) {
  return new Intl.NumberFormat(numberLocale[locale], opts).format(n);
}
export function formatMoney(
  n: number,
  l: Locale,
  currency: string = DEFAULT_CURRENCY,
  opts?: { compact?: boolean; decimals?: number },
) {
  if (currency === "INR" && Math.abs(n) >= 100_000) {
    const crore = Math.abs(n) >= 10_000_000;
    const amount = formatNumber(n / (crore ? 10_000_000 : 100_000), l, { maximumFractionDigits: Math.max(2, opts?.decimals ?? 0) });
    const unit = crore ? "crore" : "lakh";
    return "₹" + amount + " " + unit;
  }
  // minimumFractionDigits is set explicitly: with only maximumFractionDigits the
  // engines disagree on the currency default (Node 22 renders "$500.0K", current
  // Chromium "$500K"), which made server and client HTML differ (React #418).
  return new Intl.NumberFormat(numberLocale[l], {
    style: "currency",
    currency,
    notation: opts?.compact && currency !== "INR" ? "compact" : "standard",
    minimumFractionDigits: 0,
    maximumFractionDigits: opts?.decimals ?? (opts?.compact ? 1 : 0),
  }).format(n);
}
// Fixed time zone so a date renders the same on the server and in any visitor time zone.
export function formatDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(numberLocale[locale], { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(iso));
}
export const SQ_FT_PER_SQ_M = 10.7639104167;
export const toSquareFeet = (areaM2: number) => Math.round(areaM2 * SQ_FT_PER_SQ_M);
export const AREA_UNIT: Record<Locale, string> = { en: "sq ft" };
export const formatArea = (n: number, l: Locale) => `${formatNumber(toSquareFeet(n), l)} ${AREA_UNIT[l]}`;
