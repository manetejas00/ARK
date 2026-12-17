# Development

## Prerequisites

Node.js 20.9 or newer and npm. Install from the lockfile with `npm ci`. The app runs on demo data with no environment file.

## Commands

```powershell
npm.cmd run dev
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
```

End-to-end tests are in [TESTING.md](TESTING.md).

## Where to change things

| Change | Start here |
| --- | --- |
| Page UI | `app/[lang]/...` and `components/` |
| Catalogue contract | `lib/api/types.ts`, then the service in `lib/api/` |
| Validation | `lib/api/validation.ts` |
| Metadata and schema | `lib/seo/metadata.ts`, `lib/seo/jsonld.tsx` |
| Copy | `lib/i18n/dictionaries/en/` |
| Visual tokens | `app/globals.css` |

Read `node_modules/next/dist/docs/` before using a Next.js API. This project uses Cache Components. Avoid `searchParams`, `cookies()`, and `headers()` in a static server render unless the call sits inside a Suspense boundary.

`docs/DEV_GUIDE.md` still describes Arabic routes and Atlas Estates. Use it for token names and component reuse. Use this file and [ARCHITECTURE.md](ARCHITECTURE.md) for the current route and data shape.

## Standards already in the code

- TypeScript strict mode.
- Shared form validation on the client and the server.
- Server-only secrets.
- Logical CSS utilities where RTL used to matter.
- Images through `AtlasImage`.
- SEO through one metadata helper.

Do not add a service wrapper, ORM, or test framework for a one-off change.
