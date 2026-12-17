# Testing

ARK uses one automated suite: Playwright in `e2e/`, with axe-core for serious and critical WCAG 2.1 A/AA issues.

| File | Behavior it checks |
| --- | --- |
| `e2e/tests/flows.spec.js` | Filters, compare, contact validation, 404s |
| `e2e/tests/seo.spec.js` | robots, sitemap, canonicals, Open Graph, JSON-LD, noindex |
| `e2e/tests/a11y.spec.js` | axe on key pages |
| `e2e/tests/hydration.spec.js` | Home hydration across theme and motion |
| `e2e/tests/smoke.spec.js` | Status and title smoke |
| `e2e/tests/ark.spec.js` | ARK-specific UI |

## Local production run

```powershell
npm.cmd run build
npm.cmd start
```

In another terminal:

```powershell
Set-Location e2e
npm.cmd ci
npx.cmd playwright install chromium
$env:BASE_URL = 'http://localhost:3000'
npm.cmd test
```

`npm run lint` and `npm run typecheck` cover static checks. There is no Jest or Vitest runner. API responses are asserted from the Playwright flows that call `/api/properties` and the forms. A unit runner should be added only when a pure function needs branch coverage the browser suite cannot see.

Visual regression is not configured. Screenshot baselines would need a stable font and motion policy first. Accessibility color-contrast is excluded in axe because decorative motion makes the automatic result unreliable; check contrast on a settled screen when the visual design changes.

CI is `.github/workflows/e2e.yml`. Pushes to `main` or `master`, and pull requests, run lint, build, type-check, and the local Playwright suite. The scheduled job does not set `BASE_URL`, so it is not yet a verified live-site run.
