import { listFeaturedDevelopments } from "@/lib/api/developments";
import type { MetadataRoute } from "next";
import { apiConfig } from "@/lib/api/config";
import { listArticles } from "@/lib/api/articles";
// parked: import { listPublicDevelopmentSlugs } from "@/lib/api/developments";

const STATIC = ["", "/buy", "/sell", "/rent", "/properties", "/map", "/journal", "/contact", "/mortgage-calculator", "/privacy", "/terms"];
// parked: /developments Projects page. Listings are on /buy and /sell.
// parked: /neighborhoods, /agents, /about, /sell, /landlords, /valuation, /faq and sample property URLs.

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!apiConfig.siteUrl) return [];
  const articles = await listArticles();
  const paths = [
    ...STATIC,
    ...listFeaturedDevelopments().flatMap(({ slug }) => [`/properties/${slug}`, `/properties/${slug}-sell`]),
    // parked: sample property, neighbourhood, and agent URLs.
    // parked: ...devs.map((slug) => `/developments/${slug}`),
    ...articles.map((a) => `/journal/${a.slug}`),
  ];
  const articlePaths = new Map(articles.map((article) => [`/journal/${article.slug}`, article.date]));
  // parked: locale-prefixed sitemap. url: `${apiConfig.siteUrl}/en${p}`
  return paths.map((p) => {
    const detail = p.startsWith("/properties/") || p.startsWith("/journal/");
    const lastModified = articlePaths.get(p);
    return {
      url: `${apiConfig.siteUrl}${p === "" ? "/" : p}`,
      changeFrequency: (detail ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: p === "" ? 1 : detail ? 0.8 : p === "/buy" || p === "/sell" ? 0.7 : 0.5,
      ...(lastModified ? { lastModified } : {}),
    };
  });
}
