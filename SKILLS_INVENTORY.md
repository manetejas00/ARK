# Skills inventory

Reviewed and installed on 17 December 2026. Project skills are in `.cursor/skills/`. No install scripts were executed. Folders were copied after reading each `SKILL.md`. None of these skills add an npm dependency.

## Installed

| Skill | Source | Revision | When to read it |
| --- | --- | --- | --- |
| `vercel-react-best-practices` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-best-practices) | `18e8440` | React and Next.js data fetching, rendering, and bundle size. MIT, stated in `SKILL.md`. Read the rule file you need; do not apply all 70 rules at once. |
| `web-design-guidelines` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/web-design-guidelines) | `18e8440` | Accessibility, forms, keyboard behavior, and responsive UI review. The guideline snapshot is pinned inside the skill. |
| `seo-audit` | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills/tree/913b9028f33948979784d5fe012f604d42eb9b7c/skills/seo-audit) | `913b902` | Technical and on-page SEO diagnosis. Version 2.3.1. Load only the reference file the task needs. |
| `seo-geo-aeo` | [SNLabat/SEO-GEO-AEO-Skill](https://github.com/SNLabat/SEO-GEO-AEO-Skill) | `main` at install time (`SKILL.md` blob `8cf6cd99`) | GEO and AEO audits. The skill's own report step asks for a Word document and PDF. ARK already implements metadata and schema in `lib/seo`. Use the skill to audit, not to replace that code. It has no executable installer. |
| `git-workflow` | Project skill, written for ARK | This commit | Branches, commits, conflicts, and pull requests. |

Cursor discovers these from `.cursor/skills/<name>/SKILL.md`. A new session should list `git-workflow`, `seo-audit`, `seo-geo-aeo`, `vercel-react-best-practices`, and `web-design-guidelines`.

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
