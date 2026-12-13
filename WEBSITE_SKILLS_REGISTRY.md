# ARK website skills registry

The paths below show where shortlisted skills would be discovered by Codex. Installation and invocation are pending. The baseline column supplies current project guidance for each task.

| Skill | Category | Original source | Intended project path | Purpose and trigger | Compatibility | Status | Maintenance and license |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `vercel-react-best-practices` | Frontend and performance | [Vercel](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices) | `.agents/skills/vercel-react-best-practices/` | React component architecture, data fetching, rendering and bundle review | React and Next.js. Apply framework details against local Next.js docs. | Shortlisted. Install blocked. | Reviewed 13 December 2026. Immutable releases available. Skill declares MIT. |
| `web-design-guidelines` | UI/UX, accessibility and media | [Vercel](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | `.agents/skills/web-design-guidelines/` | UI or accessibility review, responsive layout, keyboard behavior, motion and image checks | Framework-agnostic review for ARK’s Tailwind and React UI. | Shortlisted. Install blocked. | Reviewed 13 December 2026. Bundled snapshot pins upstream revision `434b7f91364665f2f733b310ec54809bf8f37937`. Preserve applicable upstream notices. |
| `seo-audit` | SEO and localization | [Corey Haines](https://github.com/coreyhaines31/marketingskills/tree/main/skills/seo-audit) | `.agents/skills/seo-audit/` | Metadata, canonicals, alternate locales, crawlability and index coverage | Framework-agnostic review. Start with ARK’s existing metadata helpers, config and SEO tests. | Shortlisted. Install blocked. | Reviewed 13 December 2026. The 11 December release notes include SEO Audit 2.3.1. MIT repository. |

| Task | Relevant skill when installed | Baseline available in ARK |
| --- | --- | --- |
| React or UI implementation | React Best Practices and Web Design Guidelines | Bundled Next.js docs, `components/ui`, `app/globals.css`, smoke and accessibility specs |
| Animation, typography or media | Web Design Guidelines | Current GSAP and Framer Motion utilities, `AtlasImage`, locale formatter and browser checks |
| Backend, API or admin form | React Best Practices for server and client boundaries | `docs/BACKEND_INTEGRATION.md`, `app/api`, `lib/api/validation.ts`, `e2e/tests/flows.spec.js` |
| Database changes | None selected | Confirm the remote backend stack and ownership before applying database guidance. |
| Core Web Vitals or cache | React Best Practices | Bundled Cache Components and image docs, production build, browser measurements |
| SEO, schema, local search or AEO/GEO | SEO Audit | `lib/seo/jsonld.tsx`, `app/robots.ts`, `app/sitemap.ts`, `e2e/tests/seo.spec.js`. Define separate search evidence for AEO/GEO work. |
| Security and dependency maintenance | None selected | Review trust boundaries, validation, authorization, secrets and dependency advisories. Verify fixes using authorized defensive tests. |
| QA, accessibility or regression | Web Design Guidelines for UI review | `e2e/README.md`, existing Playwright and axe tests |
| CI/CD, release or operational work | None selected | `.github/workflows/e2e.yml`, `README.md`, `docs/DEV_GUIDE.md`, verified Vercel project configuration |
| Refactoring and documentation | React Best Practices if relevant | `AGENTS.md`, existing service types and the development and integration guides |

See [audit decisions](WEBSITE_SKILLS_AUDIT.md), [installation status](WEBSITE_SKILLS_INSTALLATION_REPORT.md) and the [usage guide](WEBSITE_SKILLS_USAGE_GUIDE.md).
