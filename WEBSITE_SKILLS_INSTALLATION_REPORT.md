# ARK website skills installation report

13 December 2026. The repository audit, source screening, registry, usage guide and project instructions are the deliverables for this session. Third-party skill installation and app runtime verification remain blocked.

| Metric | Result |
| --- | --- |
| GitHub repositories screened | 13 upstream repositories represented by the decision table and tooling notes |
| Candidate workflows screened | 19 rows in the audit table, including the bundled and retired Next.js entries |
| Packages provisionally shortlisted | 3 |
| Packages cleared through exact-revision review | 0 |
| Third-party packages installed | 0 |
| Installed skill discoveries or invocations tested | 0 |

The audit table links the sources and records the exclusion or deferral reason for each candidate. See the [registry](WEBSITE_SKILLS_REGISTRY.md) for intended installation paths and compatibility.

## Installation and test blockers

| Check | Result |
| --- | --- |
| GitHub reachability from the working shell | `curl.exe` returned `Could not resolve host: github.com`. Public upstream documentation was available for source screening. |
| Codex project skill directory | The managed session grants read access to `.agents`. Installation requires write access to `.agents/skills` in a session that permits project skill installs. |
| npm registry access | `registry.npmjs.org` did not resolve in the working shell. |
| Offline application install | `npm ci --offline` failed with `ENOTCACHED` for `zustand@5.0.16`. |
| App build, type-check, lint and Playwright | Blocked by dependency installation. No passing baseline or running local server was established. |
| Live environment | The README and CI include upstream demo references. The ARK-specific Vercel project and target URL were unverified. |

## Resume with network and project skill write access

1. Resolve an immutable release or commit for each shortlisted package. Inspect its full folder and license, then review scripts and network references. Check the upstream issue tracker against the chosen revision. Record exact versions and checksums where published.
2. Install only the reviewed skill folders via the upstream installer or the documented manual Codex project layout. Keep original definitions, references and attribution. Check for duplicate skill names first.
3. Start a fresh Codex session in ARK and confirm each skill is discoverable. Invoke React Best Practices against one existing component, Web Design Guidelines against one existing form, and SEO Audit against existing local metadata and SEO specs in review-only mode. Record the results in the registry.
4. Install the pinned app and test dependencies, then follow the verification commands in the [usage guide](WEBSITE_SKILLS_USAGE_GUIDE.md). Report any project failures separately from skill-loading results.
