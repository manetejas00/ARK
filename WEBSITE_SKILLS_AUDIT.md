# ARK website skills audit

Reviewed 13 December 2026 against the checkout of `manetejas00/ARK`. The legacy Atlas Estates name and public Vercel demo in the README describe upstream project history. The current ARK deployment binding was unverified.

## Repository inventory

| Area | Evidence and implications |
| --- | --- |
| Framework and runtime | `package.json` pins Next.js 16.5.1 and React 19.3.0. TypeScript 5, React/TSX, CSS and the Node.js runtime are used. The package requires Node 20.9 or later. The session reported Node 22.23.4 and npm 10.9.9. |
| Frontend and media | `app/[lang]`, shared `components`, `app/globals.css`, and the locale dictionaries hold the UI. ARK uses Tailwind CSS 4, Three.js, React Three Fiber, Drei, GSAP, and Framer Motion. `public/images/ark` already holds WebP assets, and `next.config.ts` configures AVIF and WebP output. |
| Routing and rendering | Next.js App Router, a root `proxy.ts`, locale-scoped routes, server-side metadata, and Cache Components. Preserve accessible fallbacks and locale-aware navigation when changing motion, layout, or rendering. |
| Server and forms | `app/api` contains same-origin Route Handlers for catalog reads and intake writes. `lib/api` contains typed service/client code, validation and optional remote integration. `docs/BACKEND_INTEGRATION.md` documents the adapter contract. |
| Database and ORM | Bundled `data/demo` is the default source. A remote API can be configured through server-side environment variables. No database schema, migration set, ORM or direct database client was found in the tracked project. The remote backend’s implementation is unknown. |
| Admin and accounts | Existing `/admin`, `/account` and `/login` UI is described as demo functionality. Review any future production auth or write access at both the server and UI boundaries. |
| Build and deploy | npm and lockfiles at the root and `e2e/`, Turbopack, ESLint, TypeScript, documented Vercel hosting and a GitHub Actions workflow in `.github/workflows/e2e.yml`. |
| Quality checks | The isolated Playwright suite includes smoke, flow, hydration, SEO and accessibility coverage. Use this suite before introducing a separate testing stack. |
| AI tooling | Codex reads `AGENTS.md`, which already contains the Next.js-generated block. No project `.agents`, `.claude`, `.cursor`, or `.codex` directory appeared in the inventory. No duplicate project skill was found. Codex’s documented project skill location is `.agents/skills/`. |

## Candidate decisions

Categories use Essential, Highly Recommended, Useful, Optional, and Not Recommended to indicate ARK fit. Only the three shortlisted packages below are proposed for a future verified installation. Sources are linked by original owner. Repository-wide activity and adoption helped prioritize review. A listing or release badge does not verify the bytes of a skill package.

| Candidate and source | Rating | Decision and dependencies |
| --- | --- | --- |
| [Bundled Next.js guides](https://github.com/vercel/next.js) | Essential | Existing project rule. Use docs from the installed Next.js version for routing, Route Handlers, data boundaries, auth, images and Cache Components. Requires the pinned app dependencies. |
| [Next best practices migration notice](https://github.com/vercel-labs/next-skills) | Not Recommended | The former standalone reference skill was retired in favor of bundled Next.js documentation. |
| [Next Cache Components optimizer](https://github.com/vercel/next.js/blob/canary/skills/next-cache-components-optimizer/SKILL.md) | Useful | ARK has Cache Components. Defer until a cache or instant-navigation task and a working baseline. It uses version-matched `@next/playwright` and a controlled testing build. |
| [Next Cache Components adoption](https://github.com/vercel/next.js/blob/canary/skills/next-cache-components-adoption/SKILL.md) | Not Recommended | Cache Components are already enabled. The migration workflow targets projects enabling them. |
| [Vercel React Best Practices](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices) | Highly Recommended | Shortlisted for React architecture, data fetching, bundle cost and re-rendering. Review referenced rules with the skill and keep package suggestions optional. |
| [Web Design Guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | Highly Recommended | Shortlisted for accessibility, responsive UX, forms, locale formatting, imagery and reduced motion. The bundled guideline snapshot has an upstream SHA and digest. |
| [React View Transitions](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-view-transitions) | Optional | Relevant to a future navigation animation request. ARK already has GSAP and Framer Motion patterns. |
| [Vercel Optimize](https://github.com/vercel-labs/agent-skills/tree/main/skills/vercel-optimize) | Optional | Requires access to ARK’s Vercel project metrics. Use for an authorized deployment performance or cost audit. |
| [Deploy to Vercel](https://github.com/vercel-labs/agent-skills/tree/main/skills/deploy-to-vercel) | Optional | Existing documented deployment route takes precedence. This skill can publish externally and needs verified platform access and explicit deployment intent. |
| [Vercel Writing Guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/writing-guidelines) | Optional | Useful for a documentation review. Existing repository guides cover routine onboarding and architecture. |
| [SEO Audit](https://github.com/coreyhaines31/marketingskills/tree/main/skills/seo-audit) | Highly Recommended | Shortlisted for canonicals, crawlability, hreflang, internal links and metadata. Preserve the referenced folder. Some live checks use network tools or integrations. |
| [Schema](https://github.com/coreyhaines31/marketingskills/tree/main/skills/schema) | Useful | Consult for a dedicated structured-data task. ARK already has a JSON-LD helper and SEO regression coverage. |
| [AI SEO](https://github.com/coreyhaines31/marketingskills/tree/main/skills/ai-seo) | Optional | Use when an AEO/GEO task defines evidence and metrics. Establish a technical SEO baseline before expanding scope. |
| [Webapp Testing](https://github.com/anthropics/skills/tree/main/skills/webapp-testing) | Not Recommended | Adds a Python Playwright workflow and a server-launch helper. ARK already has a Node-based suite and its CI. |
| [Playwright CLI skills](https://github.com/microsoft/playwright-cli) | Optional | Official browser workflow with a separate CLI and browser setup. Useful for interactive debugging if the existing test runner and browser tools cannot cover the task. |
| [Playwright Interactive](https://github.com/openai/skills/tree/main/skills/.curated/playwright-interactive) | Optional | Requires a working Codex `js_repl` and Playwright. No verification in the current session. |
| [Security Review](https://github.com/github/awesome-copilot/tree/main/skills/security-review) | Not Recommended | Community-contributed broad scanner prompt. ARK’s workflow uses defensive review of source, dependency advisories and remediation. No external security skill is needed for that baseline. |
| [Verification Before Completion](https://github.com/obra/superpowers/tree/main/skills/verification-before-completion) | Useful | Strong overlap with the verification workflow already applied in Codex and added to ARK’s project instructions. Avoid duplicate guidance. |
| [Supabase Postgres Best Practices](https://github.com/supabase/agent-skills/tree/main/skills/supabase-postgres-best-practices) | Not Recommended | Revisit if the remote backend is brought into scope and confirmed to use PostgreSQL. |

Also screened [Context7](https://github.com/upstash/context7) as a documentation integration, [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) as performance tooling, and [WordPress Develop](https://github.com/WordPress/wordpress-develop) as a framework reference. Context7 is optional because ARK prefers version-matched local docs. Lighthouse CI is an optional tool for a performance budget task. WordPress is outside this stack. Laravel, PHP, Vue, NestJS and database-specific skills have no corresponding tracked framework or datastore in ARK.

## Review findings

- Vercel publishes immutable skill releases and tracks issues publicly. The React skill declares MIT in its definition. The design skill pins its guideline snapshot and publishes a SHA-256. Confirm the distribution ZIP and notices at the selected release before install.
- Marketing Skills publishes releases and a public issue tracker. The MIT repository’s December release notes record the move of SEO guidance into separate referenced files. Review the entire selected SEO folder and applicable license at the pinned revision.
- Next.js and Playwright publish first-party docs and tools. The optimizer and browser CLI require additional runtime pieces. Their presence on GitHub is separate from compatibility with this checkout.
- For any future install, review the exact pinned revision, bundled files, scripts, imports, outbound requests and license. Record the release or commit and known issues. A standalone skill can apply its guidance without adding an application dependency.
