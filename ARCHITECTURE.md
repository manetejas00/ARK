# ARK architecture

ARK is a Next.js App Router application. English public URLs have no locale prefix. `proxy.ts` rewrites those URLs to the internal `/en` tree and redirects a visible `/en` prefix back to the root.

## Request path

```
Browser
  -> proxy.ts (locale rewrite, /api and static files excluded)
  -> app/[lang]/page or app/api/*/route.ts
  -> lib/api/* service
       -> demo data when DATA_SOURCE is demo
       -> BACKEND_API_URL when DATA_SOURCE is remote
```

Server Components call `lib/api` directly. Client Components call same-origin `/api` through `lib/api/client.ts`. UI code does not import the remote bearer token. `BACKEND_API_KEY` is read only in server config.

## Rendering

`next.config.ts` turns on Cache Components and partial prefetching. Detail routes that must 404 on the first request set `ensureStatic = "navigation"`. Metadata is built by `lib/seo/metadata.ts`. JSON-LD is built by `lib/seo/jsonld.tsx`. `app/sitemap.ts` and `app/robots.ts` expose crawl files.

## UI

Pages compose domain components. Shared layout is `Header`, `Footer`, and `AppProvider`. Visual language is the token set in `app/globals.css` (paper, ink, forest, copper). Images go through `AtlasImage` and `next/image` (AVIF and WebP). Heavy scenes load with `next/dynamic`.

## State

Compare, saved homes, saved searches, and theme preference stay in browser storage (`lib/store.ts`). Forms validate with the shared validators and, in demo mode, do not deliver email.

## Boundaries to keep

- Do not bypass `lib/api` from a page.
- Do not put secrets in `NEXT_PUBLIC_*`.
- Do not add a database client until a real datastore is chosen.
- Do not replace the App Router or the design tokens for a routine feature.

The older bilingual guide in `docs/DEV_GUIDE.md` still documents Arabic rules. Those rules apply only if Arabic is restored to `locales`.
