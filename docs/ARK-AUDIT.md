# ARK | Pre-change audit · 17 December 2026

Scope is the local App Router catalogue in demo mode. The brief has a placeholder URL. No production origin, analytics, private inventory, owner mandates or photography supplied. The package homepage belongs to the template. Findings below are source inspection, with runtime checks to follow separately.

## Buyer journey

- Home mixes a cinematic hero, four text project cards and repeated discovery, map and statistics sections. The same project can be counted twice and missing prices enter aggregates. Prioritise a small, image-led project directory and the existing search. Preserve the other modules for populated feeds. Keep the ink, copper and editorial type.
- Buy, Sell, Properties and Map draw from eight records. Each of Aaradhya Parkwood, Sky City, Salasar Kasturi Solitaire and Godrej Reserve has a paired seller route. These represent four developments, not eight offers. Distinguish intents on cards, comparisons and in search metadata. No priced commercial or rental mandate identified. Do not infer rental stock from neighbourhood rents. Legacy sample slugs, About, agent, neighbourhood and development pages are parked. Keep them parked.
- All eight records have zero price, area, beds and baths, default ready and available flags and empty amenities. These are placeholders. Cards, hero, specs, mortgage, map labels, comparisons and JSON-LD can expose them as facts or divide by zero. No owner price exists to validate or revise. Gate these displays and remove misleading offer markup. Price and bedroom filters cannot reliably segment unknown units.
- Each project has one distinct SVG placeholder. No authenticated photos, floor plans or interiors. The light study implies a real photograph. The coordinate overlay uses zeroes and seller positions are shifted east. Use locality search only until a site entrance is confirmed. Avoid artificial daylight and galleries on these records.
- Salasar Group lists West but Housing lists East. The developer also gives conflicting room counts. Block precise pin, PIN, unit and completion claims until matched to registration. All projects require phase, unit address, carpet schedule, separately labelled built-up, super built-up and saleable measurements, floor, age, title, parking, furnishing, amenity handover, availability and signed quote.
- Contact explicitly describes validation only. No verified WhatsApp recipient or delivery configuration supplied. Viewing and enquiry dialogs need the same warning and a usable developer route. Verify phone, email, consent and delivery with an authorised recipient before launch.
- Shared Buy and Sell titles and descriptions weaken intent. Sitemap omits live property paths and includes private tools. Robots and absolute links depend on site origin. Existing SEO tests expect retired English prefixes and fictional listings. Check current canonical paths separately.
- Mobile risks include the fixed action bar, long names, comparison tray and gallery. Desktop risks include sticky sidebars and oversized empty media. Test both widths with keyboard and reduced motion. Measure image weight and rendering before making performance claims. No live Core Web Vitals available.

## Release gate

Keep the existing source content. Stage research as attributed context only. No publication, change to owner price or claim of actual photography. Require owner approval and matching registration documents before release. See the companion research ledger for evidence and conflicting sources.

## Live verification and local follow-up

The [public repository](https://github.com/manetejas00/ARK) identifies [ARK](https://ark-sooty-sigma.vercel.app/) as its homepage. A direct Google search returned an interstitial. The deployed title, [eight-record feed](https://ark-sooty-sigma.vercel.app/api/properties) and [directory](https://ark-sooty-sigma.vercel.app/properties) matched this checkout. The following read-only checks took place before publication. No changes were deployed.

| Surface | Production observations | Local work |
|---|---|---|
| Home | HTTP 200, title markets rentals, repeated project intents | Residential focus, responsive banner, four project cards, locality search and map. Retained populated-feed sections in code. |
| Buy, Sell, Properties, Rent, Map | All 200. Four buyer and four seller records. Rent has no matching offer. | Separate intent labels, suppress missing figures, locality-only map estimates and reset fix. |
| Eight details | All 200. Identical paired titles. Each had a zero or invalid numeric display. | Buyer and seller guides, market panel, project and locality references, related links and concept viewer. |
| Contact, compare, saved and saved searches | All 200. No tel, mailto or wa.me destination surfaced. | Distinguish preview forms and unknown comparison cells. Saved and comparison tools omitted from sitemap. |
| Journal index and six articles, mortgage calculator, terms, privacy | All 200. Checked response and titles only. | No editorial, financial or legal revisions. |
| Search visibility | [Live sitemap](https://ark-sooty-sigma.vercel.app/sitemap.xml) listed 20 paths, no property details. | Added all eight, corrected root canonical and replaced placeholder offers with project-level structured data. |

One request per live HTML page returned in about 0.11–0.94 s, including transfer. This is a spot check, not a Core Web Vitals study. Five new 1536 × 1024 WebP concepts total approximately 1.27 MB before responsive delivery. A real gallery needs authenticated assets with usage rights. Original placeholder files remain available.

### Local QA

- Production build with the confirmed origin, local server bound to localhost. An earlier run bound to the numeric loopback address returned a self-redirect on this Windows setup. Use localhost for both server host and test URL.
- Chrome desktop and Pixel 7 emulation. The targeted run passed 43 checks, with 9 mobile duplicates skipped by the existing desktop-only SEO and accessibility suites. Included all eight details at both sizes, concept enlargement, keyboard Escape, all three primary dialogs, catalogue routing, search empty state, map zoom/reset, homepage hydration across themes and motion settings, contact validation, sitemap, metadata and axe. Automated axe checks exclude colour contrast. Reviewed screenshots at 390 and 1440 px. No physical-device, full legacy suite or remote-backend run.
- No external enquiry sent. Dialogs are previews. Verify a business-controlled recipient, WhatsApp number, consent and end-to-end delivery before advertising contact or booking. The application’s legacy API still serialises numeric placeholders and default status flags with unconfirmed=true. Downstream consumers must honour that field.
- Final publication requires approval of research and imagery. No deployment, DNS, owner pricing or live catalogue updates performed.
