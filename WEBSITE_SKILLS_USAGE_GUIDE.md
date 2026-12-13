# ARK website skills usage guide

Codex starts with the root `AGENTS.md`. It should select only guidance relevant to the task using the [registry](WEBSITE_SKILLS_REGISTRY.md). Read the complete definition and any required references for available skills before implementation. Use the fallback from the registry when a package is unavailable. For Next.js changes, the installed guides under `node_modules/next/dist/docs/` take precedence for framework behavior.

## Route tasks to existing project checks

| Task | What to read and verify |
| --- | --- |
| UI redesign or responsive changes | Read the relevant shared component and locale resources. Verify keyboard navigation, focus, reduced motion and the affected layout at mobile and desktop sizes. Run the relevant Playwright and accessibility specs. |
| API optimization or admin work | Read `docs/BACKEND_INTEGRATION.md` and the route’s callers. Verify validation, error responses, demo and remote adapter behavior where testable, and scheduled or concurrent effects for changed writes. Keep authorization and credentials on the server. |
| SEO or AEO/GEO | Check `lib/api/config.ts`, the page metadata and JSON-LD, robots and sitemap generation. Verify canonicals and alternates for the locales currently configured. Run `seo.spec.js` against the verified target. |
| Image or animation changes | Use the existing asset paths and image wrapper. Check sizes, alt text where appropriate, stable layouts, media presentation and reduced-motion behavior. Measure performance on the affected route before claiming a gain. |
| Production release | Use the repository’s build and test workflow. Check the intended Git remote and Vercel target before an authorized release. Record the release SHA, verified URL and relevant smoke results. |
| Documentation or architecture | Update the development or backend guide only where behavior or onboarding changes. Preserve the generated Next.js instructions. |

## Local verification on Windows

Install from the lockfile, then run the same app checks as CI.

```powershell
npm.cmd ci
npm.cmd run lint
npm.cmd run build
npm.cmd run typecheck
```

For end-to-end tests against the local production build, run `npm.cmd start` from the root in a separate terminal. After it is ready, use another terminal for the isolated suite.

```powershell
Set-Location e2e
npm.cmd ci
npx.cmd playwright install chromium
$env:BASE_URL = 'http://localhost:3000'
npm.cmd test
```

Set `BASE_URL` explicitly for local work because the repository also supports tests against a live URL. Use a verified and authorized target for any live checks. After changes, run `git status --short` and `git diff --check`, inspect the files changed by the task, and report the outcome of each check run.
