# Security

## What the app does today

- Catalogue reads and form posts go through same-origin Route Handlers.
- `BACKEND_API_KEY` and `INQUIRY_WEBHOOK_URL` are server-only. They are not `NEXT_PUBLIC_`.
- `lib/api/validation.ts` checks inquiry, viewing, and valuation bodies before they are accepted.
- Demo login does not create a session. Parked account and admin pages are `noindex`.
- `robots.txt` disallows `/api/` for search and AI crawlers. That is not an access-control boundary.
- Response headers set `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, and a locked-down `Permissions-Policy`.

## What is not a control yet

- There is no authentication or authorization on the API. Anyone who can reach the deployment can call the public Route Handlers.
- There is no rate limit. Demo forms can be posted repeatedly.
- There is no Content-Security-Policy. The theme script is inline, so a strict policy needs a tested nonce or hash before it is turned on.
- There is no dependency-scanning workflow in `.github/workflows`. Run `npm audit` before a release and treat the result as advisory until a finding is confirmed in this app.
- Remote mode trusts `BACKEND_API_URL`. Set it only to an API you control, over HTTPS.

## Secrets

Keep secrets in the host's environment or `.env.local`. `.env.example` has empty placeholders and is safe to commit. Do not commit a filled `.env.local`.

## Reporting

This repository has no private vulnerability inbox in-tree. Until one exists, report issues to the repository owner on GitHub rather than opening a public proof of concept.
