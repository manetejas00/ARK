/**
 * Central API configuration. Everything here is safe to evaluate on the server;
 * only NEXT_PUBLIC_* values are visible in the browser.
 */
/** Use the configured ARK origin when deployment details are available. */
function resolveSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    "";
  return raw.replace(/\/+$/, "");
}

export const apiConfig = {
  /** "demo" serves bundled sample data; "remote" proxies to BACKEND_API_URL. */
  dataSource: (process.env.DATA_SOURCE === "remote" ? "remote" : "demo") as "demo" | "remote",
  /** Server-only secrets — never expose through NEXT_PUBLIC_*. */
  backendUrl: process.env.BACKEND_API_URL ?? "",
  backendKey: process.env.BACKEND_API_KEY ?? "",
  inquiryWebhook: process.env.INQUIRY_WEBHOOK_URL ?? "",
  siteUrl: resolveSiteUrl(),
  currency: process.env.NEXT_PUBLIC_CURRENCY ?? "INR",
  mapProvider: process.env.NEXT_PUBLIC_MAP_PROVIDER ?? "demo",
  pageSize: 12,
  maxPageSize: 100,
};

export const DEMO_NOTICE = {
  en: "Sample properties and prices. AI-generated and stock images are illustrative.",
};
