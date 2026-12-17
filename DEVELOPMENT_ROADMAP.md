# ARK development roadmap

Ordered by what the current codebase can support. Nothing here is a commitment to ship it in one change.

## Now

1. Keep public SEO metadata, sitemap, robots, and JSON-LD covered by `e2e/tests/seo.spec.js`.
2. Run the existing lint, type-check, build, and Playwright path before a release.
3. Use `.cursor/skills/` for React performance, UI review, SEO audit, GEO/AEO audit, and Git.

## Next, only with a product decision

1. Replace parked About, agents, and contact details with facts that can be published. Do not invent an office, phone, or reviews.
2. Point the weekly CI job at a verified production URL. The workflow file does not currently set `BASE_URL` for that job.
3. Confirm which Vercel project serves `manetejas00/ARK` and set `NEXT_PUBLIC_SITE_URL` for that domain.

## Later, only if the system is introduced

1. Real authentication and authorization, with server checks on every write.
2. A named database, migrations, and backups. There is no schema to migrate today.
3. Rate limiting and a content-security policy once inline scripts and third-party assets are inventoried.
4. Error tracking and uptime monitoring on the verified production project.
5. A unit-test runner if a pure function gains enough branches to deserve tests outside Playwright.

## Explicitly out of scope until the stack changes

Laravel, Nest, Prisma, Redis, Docker, and Nginx skills. Hosting is the Next.js project on Vercel, not a self-managed web server.
