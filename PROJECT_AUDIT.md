# ARK project audit

Audit date: 17 December 2026. Branch inspected: `main` at `ebbe09e`, remote `https://github.com/manetejas00/ARK.git`. No application database or auth provider was added during this audit.

## Stack

| Area | What the repository actually uses |
| --- | --- |
| Frontend | Next.js 16.5.1 App Router, React 19.3, TypeScript 5, Tailwind CSS 4 |
| UI system | Design tokens in `app/globals.css`; shared pieces in `components/ui`, `components/layout`, `components/property`, `components/listings` |
| Motion | GSAP, Framer Motion, React Three Fiber, Drei, Three.js |
| Backend | Next.js Route Handlers in `app/api`. No separate backend framework is in this repo. |
| Data | Bundled catalogue in `data/demo` and `data/projects`. `DATA_SOURCE=remote` can proxy to `BACKEND_API_URL`. No ORM, SQL client, Redis, or migration folder. |
| Auth | `/login`, `/account`, and `/admin` are parked demo screens. There is no session library, password store, or RBAC. |
| Languages | TypeScript, TSX, CSS, and a small Playwright suite in JavaScript. Public copy is English. `lib/i18n` still has an `en` field shape; `locales` is `["en"]`. |
| Hosting | Documented as Vercel. `next.config.ts` enables Cache Components. No Dockerfile, Nginx, or Apache config. |
| Git | `main` tracks `origin/main`. Recent history uses sentence-style messages, not a strict Conventional Commits prefix. |
| CI | `.github/workflows/e2e.yml` lints, builds, type-checks, and runs Playwright. It previously ran only on `master`, while the branch in use is `main`. |
| Tests | Playwright in `e2e/`: flows, hydration, SEO, axe accessibility, smoke. No unit-test runner. |
| Agent docs | `AGENTS.md`, `WEBSITE_SKILLS_REGISTRY.md`, `WEBSITE_SKILLS_USAGE_GUIDE.md`, `WEBSITE_SKILLS_AUDIT.md`. |

## Routes and modules

Public pages include home, buy, sell, rent, properties, map, journal, contact, mortgage calculator, privacy, and terms. Project URLs under `/developments` redirect to the property or buy page. About, FAQ, neighbourhoods, agents, landlords, valuation, login, account, and admin render a parked notice and are `noindex`.

API routes: properties, locations, neighbourhoods, agents, developments, inquiries, viewing requests, valuation requests. Validation lives in `lib/api/validation.ts`.

## Documentation drift

`README.md` and `docs/DEV_GUIDE.md` still describe Atlas Estates, Arabic/English routes, and a fictional city. The running app serves ARK in English at the root and rewrites internally through `/en`. Treat those older guides as historical unless a section matches the current files.

## Not present

Database, Redis, Docker, a real authentication system, background jobs, application logging/monitoring SDKs, CSP, and rate limiting. Do not install skills or packages for those until the corresponding system exists.
