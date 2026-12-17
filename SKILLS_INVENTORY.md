# Skills inventory

Reviewed and installed on 17 December 2026. Every skill markdown file is in `skills/`. Supporting references stay in the named subfolders beside those files. None of these skills add an npm dependency.

## Installed

| Skill | Source | Revision | When to read it |
| --- | --- | --- | --- |
| `vercel-react-best-practices` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-best-practices) | `18e8440` | `skills/vercel-react-best-practices/SKILL.md`. React and Next.js data fetching, rendering, and bundle size. MIT. Read one rule file at a time. |
| `web-design-guidelines` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/web-design-guidelines) | `18e8440` | `skills/web-design-guidelines/SKILL.md`. Accessibility, forms, keyboard behavior, and responsive UI review. |
| `seo-audit` | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills/tree/913b9028f33948979784d5fe012f604d42eb9b7c/skills/seo-audit) | `913b902` | `skills/seo-audit/SKILL.md`. Technical and on-page SEO diagnosis. Version 2.3.1. |
| `seo-geo-aeo` | [SNLabat/SEO-GEO-AEO-Skill](https://github.com/SNLabat/SEO-GEO-AEO-Skill) | `main` at install time | `skills/seo-geo-aeo/SKILL.md`. GEO and AEO audits. ARK metadata stays in `lib/seo`. |
| `git-workflow` | Project skill, written for ARK | This branch | `skills/git-workflow/SKILL.md`. Branches, commits, conflicts, and pull requests. |

Read the file in `skills/` that matches the task. Do not expect a separate `SKILL.md` per directory.

## Skipped

| Candidate | Why it was not installed |
| --- | --- |
| Vercel `deploy-to-vercel`, `vercel-cli-with-tokens` | Can publish or use deployment tokens. Deploy only when asked. |
| Vercel `react-native-skills`, `react-view-transitions` | No React Native app. View transitions would compete with the existing GSAP and Framer Motion work. |
| Vercel `composition-patterns`, `writing-guidelines`, `vercel-optimize` | Useful later. Not required to operate the current UI, and optimize needs a linked Vercel project. |
| Next.js `create-pr` skill | Marked internal to the Next.js repository, targets `canary`, and tells the agent to push and open a PR. That conflicts with ARK's rule not to push unless asked. |
| Community `git-workflow` gists | Not from a publisher reviewed for this repo. The project skill above carries the ARK rules instead. |
| Marketing `schema`, `ai-seo`, `programmatic-seo` | Overlap with `seo-audit`, `seo-geo-aeo`, and `lib/seo`. Add one only for a task those two do not cover. |
| Supabase, Prisma, Redis, Docker, Nginx skills | No database, cache, or container in this repository. |
| OWASP mega-prompts and security scanners | No reviewed first-party skill that matches this app. Security work stays in `SECURITY.md` and review of the Route Handlers. |
| Python Playwright and extra test-runner skills | `e2e/` and GitHub Actions already run Playwright and axe. A second runner would not test new behavior by itself. |
| Lighthouse CI | Optional when a performance budget is agreed. Not installed, so CI time stays on the current suite. |

Personal skills already available in the Cursor user profile (superpowers, Postman, Figma, ponytail) were left in place and were not copied into the repo.
