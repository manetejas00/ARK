import {
  AMENITIES, ARCH_STYLES, PROPERTY_TYPES,
  type Amenity, type ArchStyle, type Completion, type Furnished, type Property, type PropertyQuery,
  type PropertyType, type SortKey,
} from "@/lib/api/types";
import { publicAreas as neighborhoods } from "@/data/projects/areas";
import { CONFIRM, featuredDevelopments } from "@/data/projects/featured-developments";
import { research } from "@/data/projects/research";
// parked: import { neighborhoods } from "@/data/demo/neighborhoods";

/** Isomorphic helpers shared by the URL layer, the UI and the API service. */
type Raw = URLSearchParams | Record<string, string | string[] | undefined>;

const get = (raw: Raw, k: string): string | undefined => {
  if (raw instanceof URLSearchParams) return raw.get(k) ?? undefined;
  const v = raw[k];
  return Array.isArray(v) ? v[0] : v;
};
const num = (s?: string) => {
  if (s === undefined || s === "") return undefined;
  const n = Number(s);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
};
const list = <T extends string>(s: string | undefined, allowed: readonly T[]): T[] | undefined => {
  if (!s) return undefined;
  const out = s.split(",").filter((x): x is T => (allowed as readonly string[]).includes(x));
  return out.length ? out : undefined;
};

const SORTS: SortKey[] = ["relevance", "price-asc", "price-desc", "newest"];
const FURNISHED: Furnished[] = ["furnished", "semi", "unfurnished"];
const COMPLETIONS: Completion[] = ["ready", "under-construction", "off-plan"];

export function parseQuery(raw: Raw): PropertyQuery {
  const purpose = get(raw, "purpose");
  const availability = get(raw, "availability");
  const sort = get(raw, "sort") as SortKey | undefined;
  const furn = get(raw, "furnished") as Furnished | undefined;
  const comp = get(raw, "completion") as Completion | undefined;
  return {
    purpose: purpose === "sale" || purpose === "rent" || purpose === "sell" ? purpose : undefined,
    availability: availability === "available" || availability === "sold" || availability === "under-offer" || availability === "coming-soon" ? availability : undefined,
    q: get(raw, "q")?.trim() || undefined,
    neighborhood: get(raw, "neighborhood") || undefined,
    types: list<PropertyType>(get(raw, "type"), PROPERTY_TYPES),
    styles: list<ArchStyle>(get(raw, "style"), ARCH_STYLES),
    minPrice: num(get(raw, "minPrice")),
    maxPrice: num(get(raw, "maxPrice")),
    beds: num(get(raw, "beds")),
    baths: num(get(raw, "baths")),
    minArea: num(get(raw, "minArea")),
    maxArea: num(get(raw, "maxArea")),
    furnished: furn && FURNISHED.includes(furn) ? furn : undefined,
    amenities: list<Amenity>(get(raw, "amenities"), AMENITIES),
    completion: comp && COMPLETIONS.includes(comp) ? comp : undefined,
    developmentId: get(raw, "development") || undefined,
    featured: get(raw, "featured") === "1" ? true : undefined,
    ids: get(raw, "ids")?.split(",").filter(Boolean),
    sort: sort && SORTS.includes(sort) ? sort : undefined,
    page: num(get(raw, "page")),
    pageSize: num(get(raw, "pageSize")),
  };
}

export function serializeQuery(q: PropertyQuery): URLSearchParams {
  const p = new URLSearchParams();
  const set = (k: string, v: unknown) => {
    if (v === undefined || v === null || v === "" || (Array.isArray(v) && !v.length)) return;
    p.set(k, Array.isArray(v) ? v.join(",") : String(v));
  };
  set("purpose", q.purpose);
  set("availability", q.availability);
  set("q", q.q);
  set("neighborhood", q.neighborhood);
  set("type", q.types);
  set("style", q.styles);
  set("minPrice", q.minPrice);
  set("maxPrice", q.maxPrice);
  set("beds", q.beds);
  set("baths", q.baths);
  set("minArea", q.minArea);
  set("maxArea", q.maxArea);
  set("furnished", q.furnished);
  set("amenities", q.amenities);
  set("completion", q.completion);
  set("development", q.developmentId);
  set("featured", q.featured ? "1" : undefined);
  set("ids", q.ids);
  set("sort", q.sort && q.sort !== "relevance" ? q.sort : undefined);
  set("page", q.page && q.page > 1 ? q.page : undefined);
  set("pageSize", q.pageSize);
  return p;
}

/** Number of active filters (excluding purpose / sort / paging). */
export function activeFilterKeys(q: PropertyQuery): (keyof PropertyQuery)[] {
  const keys: (keyof PropertyQuery)[] = ["q", "neighborhood", "types", "availability", "styles", "minPrice", "maxPrice", "beds", "baths", "minArea", "maxArea", "furnished", "amenities", "completion", "developmentId", "featured"];
  return keys.filter((k) => {
    const v = q[k];
    return v !== undefined && !(Array.isArray(v) && !v.length);
  });
}

const norm = (s: string) => s.toLowerCase().normalize("NFKD");

const BHK_WORDS: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5 };

/** Configurations named in published project copy, such as "1 and 2 BHK" or "three-bedroom". */
export function bhkNumbers(text: string): number[] {
  const found = new Set<number>();
  const lower = text.toLowerCase();
  for (const match of lower.matchAll(/(\d+)\s*(?:and\s+(\d+)\s*)?bhk\b/g)) {
    found.add(Number(match[1]));
    if (match[2]) found.add(Number(match[2]));
  }
  for (const match of lower.matchAll(/\b(one|two|three|four|five)[\s-]bedroom\b/g)) {
    found.add(BHK_WORDS[match[1]]);
  }
  return [...found].filter((n) => n >= 1 && n <= 10).sort((a, b) => a - b);
}

/** Housing.com locality range, in ₹ per sq ft. Not a flat's price. */
export function localityRateRange(developmentId?: string): { low: number; high: number } | undefined {
  const range = developmentId ? research[developmentId]?.range : undefined;
  if (!range) return undefined;
  const [low, high] = range.split(/[–-]/).map((part) => Number(part.replace(/[^\d.]/g, "")));
  if (!Number.isFinite(low) || !Number.isFinite(high) || low <= 0 || high < low) return undefined;
  return { low, high };
}

export function rateOverlaps(range: { low: number; high: number } | undefined, min?: number, max?: number): boolean {
  if (min === undefined && max === undefined) return true;
  if (!range) return false;
  if (min !== undefined && range.high < min) return false;
  if (max !== undefined && range.low > max) return false;
  return true;
}

/** Confirmed homes use their bedroom count. Unconfirmed projects use only a stated configuration. */
export function propertyBhk(p: Property): number[] {
  if (!p.unconfirmed) return p.bedrooms > 0 ? [p.bedrooms] : [];
  const project = p.developmentId ? featuredDevelopments.find((item) => item.slug === p.developmentId) : undefined;
  if (project && project.bhk !== CONFIRM) return bhkNumbers(project.bhk);
  const description = p.developmentId ? research[p.developmentId]?.description : undefined;
  return description ? bhkNumbers(description) : [];
}

function textScore(p: Property, q: string): number {
  const hood = neighborhoods.find((h) => h.slug === p.neighborhood);
  const hay = norm(
    [p.title.en, p.location.en, p.ref, p.type, p.style, hood?.name.en, ...propertyBhk(p).map((n) => `${n} bhk`)].filter(Boolean).join(" "),
  );
  const terms = norm(q).split(/\s+/).filter(Boolean);
  let score = 0;
  for (const t of terms) {
    if (!hay.includes(t)) return 0;
    score += norm(p.title.en).includes(t) ? 3 : 1;
  }
  return score;
}

export function filterProperties(all: Property[], q: PropertyQuery): Property[] {
  let out = all.filter((p) => {
    if (q.ids && !q.ids.includes(p.id) && !q.ids.includes(p.slug)) return false;
    if (q.purpose && p.purpose !== q.purpose) return false;
    if (q.availability && p.availability !== q.availability) return false;
    if (q.neighborhood && p.neighborhood !== q.neighborhood) return false;
    if (q.types?.length && !q.types.includes(p.type)) return false;
    if (p.unconfirmed && (q.completion || q.furnished || q.styles?.length || q.minArea !== undefined || q.maxArea !== undefined || q.baths !== undefined)) return false;
    if (q.styles?.length && !q.styles.includes(p.style)) return false;
    if (q.minPrice !== undefined || q.maxPrice !== undefined) {
      if (p.unconfirmed) {
        if (!rateOverlaps(localityRateRange(p.developmentId), q.minPrice, q.maxPrice)) return false;
      } else {
        if (q.minPrice !== undefined && p.price < q.minPrice) return false;
        if (q.maxPrice !== undefined && p.price > q.maxPrice) return false;
      }
    }
    if (q.beds !== undefined && !propertyBhk(p).includes(q.beds)) return false;
    if (q.baths !== undefined && p.bathrooms < q.baths) return false;
    if (q.minArea !== undefined && p.area < q.minArea) return false;
    if (q.maxArea !== undefined && p.area > q.maxArea) return false;
    if (q.furnished && p.furnished !== q.furnished) return false;
    if (q.amenities?.length && !q.amenities.every((a) => p.amenities.includes(a))) return false;
    if (q.completion && p.completion !== q.completion) return false;
    if (q.developmentId && p.developmentId !== q.developmentId) return false;
    if (q.featured && !p.featured) return false;
    if (q.q && textScore(p, q.q) === 0) return false;
    return true;
  });
  const sort = q.sort ?? "relevance";
  const rel = (p: Property) => (q.q ? textScore(p, q.q) * 10 : 0) + (p.featured ? 5 : 0) + new Date(p.addedAt).getTime() / 1e12;
  out = [...out].sort((a, b) => {
    switch (sort) {
      case "price-asc": return a.price - b.price;
      case "price-desc": return b.price - a.price;
      case "newest": return +new Date(b.addedAt) - +new Date(a.addedAt);
      default: return rel(b) - rel(a);
    }
  });
  return out;
}
