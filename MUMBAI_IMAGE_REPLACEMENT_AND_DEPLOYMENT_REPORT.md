# ARK Mumbai image replacement and deployment report

Audit baseline: `b0cd656` on `main`, tracking `origin/main` (`manetejas00/ARK`).

The bundled source audit identified 46 distinct active photographic image paths across 118 authored placements. Seven are local illustrations and 39 are remote stock URLs. Four additional legacy WebP files bring the reviewed photographic path count to 50. All 50 existing paths were left in place and zero replacements were applied. Six local illustrations and ten stock URLs are referenced by more than one entity, accounting for 72 repeat placements beyond the first use of each image. Zero of those overlaps were resolved. SHA-256 and dimension checks covered all 11 local WebP files and found no byte-for-byte duplicates. Remote image contents and perceptual similarity are unverified.

The checkout uses a fictional real-estate catalog. Real locality photographs can represent public streets and skylines. Listing and development photographs must be provided for the actual properties, or identified as illustrative references for the fictional catalog. Agent portraits need to correspond to the people represented or remain visibly illustrative.

## Local image inventory

| Existing asset under `public/images/ark/` | Existing use | Dimensions declared in source | Disposition and proposed replacement |
|---|---|---|---|
| `mumbai-waterfront-hero.webp` | Homepage hero, including responsive and animation variants | 1774 × 887 | Replace the AI illustration with a verified Mumbai waterfront photograph. The CC0 photo *Skyline of Mumbai from sea link.jpg* by Creater903a is a candidate for a 2:1 crop. |
| `mumbai-bandra-apartments.webp` | Neighborhood profiles, development imagery | 1440 × 960 | Use distinct location photographs for the neighborhood profiles and separate development photography. |
| `mumbai-malabar-villa.webp` | Neighborhood profiles, development imagery, sample property covers | 1440 × 960 | Use a distinct photograph for each locality and each property or development. |
| `mumbai-seafront-living.webp` | Development and sample property galleries | 1440 × 960 | Use a project-specific interior and separate property-specific interiors. |
| `mumbai-chembur-residences.webp` | Neighborhood and development imagery | 1440 × 960 | Use a Chembur neighborhood photograph and a separate development reference. |
| `mumbai-borivali-gardens.webp` | Neighborhood profiles and development imagery | 1440 × 960 | Use independent images for each locality and development. |
| `mumbai-worli-tower.webp` | Neighborhood image and penthouse covers | 1440 × 960 | Use a verified Worli locality photo and separate penthouse images. |
| `apartment-exterior.webp` | No code reference found | 1440 × 960 | Retain as an unused legacy asset. |
| `courtyard-hero.webp` | No code reference found | 1774 × 887 | Retain as an unused legacy asset. |
| `courtyard-villa.webp` | No code reference found | 1440 × 810 | Retain as an unused legacy asset. |
| `indian-living-room.webp` | No code reference found | 1440 × 960 | Retain as an unused legacy asset. |

Candidate source: [Skyline of Mumbai from sea link.jpg, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Skyline_of_Mumbai_from_sea_link.jpg).

## Image sources and usage

- `lib/ark-images.ts` maps seven local WebP illustrations into the homepage and demo catalogs.
- `data/demo/images.ts` builds cropped Unsplash URLs for stock photos. The default requested crop is 1600 × 1067. Development galleries directly reference stock indices 84, 0, 78 and 5 in addition to the local illustrations.
- `data/demo/properties.ts` supplies images used in listing cards, listing details, galleries, saved listings, comparisons, map previews and property social metadata. Responsive crops and use of a cover on both its own card and its own detail page are intentional.
- `data/demo/neighborhoods.ts` supplies eight neighborhood covers with five distinct source images. The Bandra apartment, Malabar villa and Borivali garden concepts each cover two neighborhoods. Four of the five source images also appear in development galleries. The Worli tower image also appears as a sample penthouse cover.
- `data/demo/developments.ts` supplies four sample developments with nine distinct images. Some of those images also appear in other sections.
- The About hero uses stock index 0. Six journal articles each have one cover. The agent directory and profiles use monograms. The CSS background rules inspected use gradients and SVG effects. The homepage, listings and gallery components render images from the catalogs above.
- `app/[lang]/opengraph-image.tsx` generates the default share image. `app/favicon.ico` is a site icon. `docs/screenshots/` contains repository documentation screenshots.
- `lib/api/config.ts` supports a demo catalog and a remote backend. Source inspection covers the bundled catalog only. No production CMS or database image inventory is verified.
- `components/admin/AdminSections.tsx` describes image-management routes. The checked-in route list contains no corresponding upload, ordering or delete handler, so real uploads cannot be verified against the bundled app.

## Bundled remote image inventory

All rows below are candidates for replacement. Each path is on `https://images.unsplash.com` with the existing query `?auto=format&fit=crop&w=1600&h=1067&q=75`. Dimensions are the requested crop. Development and article numbers refer to their order in the respective demo data files.

| Stock index | Existing path | Entity or component | Proposed replacement |
|---|---|---|---|
| 0 | `/photo-1431576901776-e539bd916ba2` | Development 2, About hero | Mumbai architecture photograph for About and a separate development reference |
| 1 | `/photo-1441974231531-c6227db76b6e` | Property p-028 | Distinct Maharashtra landscape reference appropriate to the sample plot |
| 2 | `/photo-1444723121867-7a241cacace9` | Journal article 3 | Distinct India-based editorial photo relevant to the article |
| 4 | `/photo-1449824913935-59a10b8d2000` | Journal article 5 | Distinct India-based editorial photo relevant to the article |
| 5 | `/photo-1449844908441-8829872d2607` | Development 4 | Development-specific reference photo |
| 8 | `/photo-1464822759023-fed622ff2c3b` | Property p-026 | Distinct Maharashtra landscape reference appropriate to the sample plot |
| 9 | `/photo-1470770841072-f978cf4d019e` | Property p-028 | Distinct Maharashtra landscape reference appropriate to the sample plot |
| 10 | `/photo-1477959858617-67f85cf4f1df` | Journal article 6 | Distinct India-based editorial photo relevant to the article |
| 12 | `/photo-1480074568708-e7b720bb3f09` | Journal article 1 | Distinct India-based editorial photo relevant to the article |
| 14 | `/photo-1484154218962-a197022b5858` | Property p-008, Property p-014 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 17 | `/photo-1493809842364-78817add7ffb` | Property p-010, Property p-020 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 19 | `/photo-1494526585095-c41746248156` | Journal article 2 | Distinct India-based editorial photo relevant to the article |
| 20 | `/photo-1496568816309-51d7c20e3b21` | Journal article 4 | Distinct India-based editorial photo relevant to the article |
| 21 | `/photo-1497366216548-37526070297c` | Property p-003 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 22 | `/photo-1500382017468-9049fed747ef` | Property p-027 | Distinct Maharashtra landscape reference appropriate to the sample plot |
| 23 | `/photo-1502672260266-1c1ef2d93688` | Property p-009, Property p-016, Property p-019 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 24 | `/photo-1503174971373-b1f69850bded` | Property p-003 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 26 | `/photo-1505693416388-ac5ce068fe85` | Property p-011 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 27 | `/photo-1506905925346-21bda4d32df4` | Property p-026 | Distinct Maharashtra landscape reference appropriate to the sample plot |
| 31 | `/photo-1512918728675-ed5a9ecdebfd` | Property p-011, Property p-017 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 34 | `/photo-1516455590571-18256e5bb9ff` | Property p-009, Property p-024 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 37 | `/photo-1522156373667-4c7234bbd804` | Property p-005, Property p-018, Property p-022 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 38 | `/photo-1522708323590-d24dbb6b0267` | Property p-021, Property p-025 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 39 | `/photo-1522771739844-6a9f6d5f14af` | Property p-010, Property p-015, Property p-023 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 43 | `/photo-1536376072261-38c75010e6c9` | Property p-012, Property p-029 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 51 | `/photo-1556911220-bff31c812dba` | Property p-007 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 52 | `/photo-1556912172-45b7abe8b7e1` | Property p-007 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 54 | `/photo-1560185127-6ed189bf02f4` | Property p-006 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 55 | `/photo-1560448204-e02f11c3d0e2` | Property p-006 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 60 | `/photo-1568495248636-6432b97bd949` | Property p-002 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 73 | `/photo-1600210492486-724fe5c67fb0` | Property p-008 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 74 | `/photo-1600566752355-35792bedcfea` | Property p-001 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 76 | `/photo-1600566753151-384129cf4e3e` | Property p-001 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 78 | `/photo-1600566753376-12c8ab7fb75b` | Development 3 | Development-specific reference photo |
| 79 | `/photo-1600573472550-8090b5e0745e` | Property p-004 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 83 | `/photo-1600585154340-be6161a56a0c` | Property p-005 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 84 | `/photo-1600585154526-990dced4db0d` | Development 1 | Development-specific reference photo |
| 86 | `/photo-1600607686527-6fb886090705` | Property p-002 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |
| 88 | `/photo-1600607687920-4e2a09cf159d` | Property p-004 | A distinct exterior or interior photo for each indicated listing, with gallery views from the same property |

## Map and address

The Contact dictionary contains an empty address. The configured map provider defaults to `demo`, and `components/atlas/DemoSvgMap.tsx` provides a schematic map of sample Mumbai localities. A verified ARK building address or pin is required before adding an office marker or directions. Verified office coordinates are pending.

## Build, Git and production

| Check | Status |
|---|---|
| Production build and Playwright suite | Pending dependency installation and local site startup |
| Responsive widths | 360, 390, 768, 1024, 1440 and 1920 px pending |
| Image and network checks | Production image loading, perceptual uniqueness, SEO image URLs and browser errors pending |
| Commit and push | No implementation commit or push. Baseline `b0cd656`, branch `main` |
| Production deployment | ARK production URL and deployment workflow unverified. The repository README links to the upstream Atlas Estates demo, and the checked-in CI is configured to run on pushes to `master` |
| Live verification | Pending a verified ARK deployment |
