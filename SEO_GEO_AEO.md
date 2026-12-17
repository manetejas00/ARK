# SEO, GEO, and AEO

Implementation lives in the app, not only in the skills.

| Concern | Where |
| --- | --- |
| Titles, descriptions, canonicals, Open Graph, X cards, index rules | `lib/seo/metadata.ts` |
| Organization, WebSite, listings, breadcrumbs, FAQ, HowTo, articles | `lib/seo/jsonld.tsx` |
| Sitemap | `app/sitemap.ts` |
| Crawlers | `app/robots.ts` allows public HTML, including major AI crawlers, and disallows `/api/` |
| Visible breadcrumbs | `components/seo/Breadcrumbs.tsx` |
| Regression checks | `e2e/tests/seo.spec.js` |

Public pages are indexable. Parked and private pages are `noindex`. `/developments` permanently redirects to the canonical buy or property URL.

GEO copy uses the public description and the four localities. It does not claim an office, phone, award, or review. Journal posts are labelled sample editorial.

AEO content that matches visible text:

- Home: “What is ARK?”
- Contact: the questions already shown, with FAQ schema
- Mortgage calculator: the formula, four steps, and the “not a quote” answer, with HowTo and FAQ schema

Skills:

- [skills/seo-audit/SKILL.md](skills/seo-audit/SKILL.md) for a technical or on-page diagnosis
- [skills/seo-geo-aeo/SKILL.md](skills/seo-geo-aeo/SKILL.md) for an AI-search and answer-engine audit

Do not mark Core Web Vitals as passing without a PageSpeed Insights or field report for the deployed URL.
