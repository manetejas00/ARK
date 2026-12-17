# ARK website skills registry

The paths below show where shortlisted skills would be discovered by Codex. Installation and invocation are pending. The baseline column supplies current project guidance for each task.

| Skill | Category | Original source | Intended project path | Purpose and trigger | Compatibility | Status | Maintenance and license |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `vercel-react-best-practices` | Frontend and performance | [Vercel](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-best-practices) | `.cursor/skills/vercel-react-best-practices/` | React component architecture, data fetching, rendering and bundle review | React and Next.js. Apply framework details against local Next.js docs. | Installed 17 December 2026 at `18e8440`. | Skill declares MIT. |
| `web-design-guidelines` | UI/UX, accessibility and media | [Vercel](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/web-design-guidelines) | `.cursor/skills/web-design-guidelines/` | UI or accessibility review, responsive layout, keyboard behavior, motion and image checks | Framework-agnostic review for ARK’s Tailwind and React UI. | Installed 17 December 2026 at `18e8440`. | Bundled snapshot pins upstream revision `434b7f91364665f2f733b310ec54809bf8f37937`. |
| `seo-audit` | SEO and localization | [Corey Haines](https://github.com/coreyhaines31/marketingskills/tree/913b9028f33948979784d5fe012f604d42eb9b7c/skills/seo-audit) | `.cursor/skills/seo-audit/` | Metadata, canonicals, alternate locales, crawlability and index coverage | Framework-agnostic review. Start with ARK’s existing metadata helpers, config and SEO tests. | Installed 17 December 2026 at `913b902`. | SEO Audit 2.3.1. |
| `seo-geo-aeo` | GEO and AEO | [SNLabat](https://github.com/SNLabat/SEO-GEO-AEO-Skill) | `.cursor/skills/seo-geo-aeo/` | AI-search and answer-engine audits | Audit method only. ARK metadata stays in `lib/seo`. | Installed 17 December 2026 from `main`. | No installer script. Verified `SKILL.md` and `README.md`. |
| `git-workflow` | Git and GitHub | Project skill | `.cursor/skills/git-workflow/` | Branches, commits, conflicts, pull requests | Does not push or merge unless the user asks. | Installed 17 December 2026. | Written for ARK after rejecting auto-push skills. |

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
