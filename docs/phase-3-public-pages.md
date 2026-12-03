# Phase 3 — Public pages and content states

## Purpose

Phase 3 turns the Phase 2 visual shell into the full public route set. Every
page a family, student or visitor is expected to reach now has a real URL,
consistent layout and honest placeholder/empty/error states.

The site is still a **design preview**. No school fact has been invented, and
every unverified claim is explicitly labelled.

## Delivered routes

| Route | Purpose | State |
|---|---|---|
| `/` | Homepage: introduction, pathways, notices, activities, gallery, contact | Placeholder content |
| `/about` | Story, mission/vision, values, principal, facilities | Placeholder story; principal and message confirmed |
| `/academics` | Subjects, intermediate groups, courses table, vocational education, meal menu | Seats, school hours and working days supplied; weekly menu pending |
| `/admissions` | Process, key dates, documents, CGG online-admissions block, FAQs, enquiry preview | CGG portal link live; seat numbers supplied; dates pending |
| `/faculty` | Principal profile and staff-group structure | Staff details pending |
| `/notices` | Notice list with pinned item and categories | Placeholder notices |
| `/notices/[slug]` | Notice detail, attachments state and related notices | Four placeholder slugs |
| `/events` | Event cards plus empty past-events archive | Tentative dates |
| `/events/[slug]` | Event detail, date/time/venue and related events | Three placeholder slugs |
| `/gallery` | Album grid and image-handling policy | Photos pending |
| `/gallery/[slug]` | Album photo-slot grid | Six placeholder slugs |
| `/downloads` | Document library | Intentional empty state |
| `/contact` | Contact details, map link, enquiry routes and form preview | Address, phone, email, office hours and Google Maps link confirmed |
| `/privacy`, `/terms` | Legal placeholders | Pending review |
| `/design-system` | Internal component/token reference | Preview only |

Detail slugs are generated with `generateStaticParams`; unknown slugs call
`notFound()` and render the custom 404 page.

## Shared components added

- `Breadcrumbs` — accessible breadcrumb trail on every inner page.
- `PageHero` — consistent eyebrow, h1, description, badge, aside and actions.
- `PageCta` — repeated end-of-page next-step band.
- `ContentNotice` — warning/info panel used to mark unverified content.
- `EmptyState` — honest empty state for downloads, archives and attachments.
- `EnquiryFormPreview` — disabled admission/contact form with privacy hint.
- `PrimaryNav` — client navigation with active-route state and `aria-current`.
- `loading.tsx` — route-level skeleton.
- `error.tsx` — client error boundary using the Cache Components `retry` API.

## Content and safety rules

- All copy lives in `src/content/placeholders.ts` and is clearly labelled.
- No staff names, dates, statistics, affiliations or achievements are invented.
- The school name, village, district, principal, welcome copy, principal’s
  message, phone, email, office hours, academic year, school hours, working days,
  establishment date, board, management, UDISE and college codes, subjects,
  vocational trades, seat numbers and intermediate groups are supplied by the
  school. The campus, principal and government photographs are supplied for
  publication.
- Admissions are routed to the official Telangana Model Schools (CGG) portal
  (`https://telanganams.cgg.gov.in/TGMSWEB20/#/`). External links open in a new
  tab with `rel="noopener noreferrer"` and announce the new tab to screen
  readers. The site itself never accepts applications or payments.
- Downloads stay empty until verified files are uploaded.
- Gallery slots state that consent, alt text and approval are required.
- The enquiry forms are disabled and explain that the API is not connected.
- The site remains `noindex, nofollow` with the persistent “Design preview”
  ribbon.

## Technical notes

### Partial Prefetching and URL data

The project uses `cacheComponents: true` and `partialPrefetching: true`. In this
mode the shared App Shell cannot depend on a single URL, so reading `params`
outside a `<Suspense>` boundary triggers the `instant-shell-url-data` dev
insight.

Each dynamic page therefore:

1. exports a synchronous page that renders a `<Suspense>` boundary, and
2. passes the `params` promise into an async child that awaits it.

This keeps the App Shell URL-independent while the slug-specific content streams
in. `generateMetadata` still resolves the slug for per-page titles and
canonicals.

### Route crawler

`scripts/check-routes.mjs` verifies all public routes plus a 404 case:

- expected HTTP status
- exactly one `h1`
- `lang="en-IN"`
- skip link present
- no horizontal overflow
- no unexpected console errors

The expected `404` resource message on the not-found route is filtered out.

## Verification

| Check | Result |
|---|---|
| `npm run check` (ESLint + TypeScript) | Pass |
| `npm run build` | Pass — 32 static/partial routes |
| `node scripts/check-routes.mjs` | 27/27 routes pass |
| Lighthouse accessibility (home, admissions, notice detail, contact) | 100 |
| Lighthouse best practices (same routes) | 100 |
| Lighthouse SEO (same routes) | 63 — only failure is the intentional `noindex` |
| Responsive overflow at 390/768/1024/1281px | None on sampled key routes |
| CGG portal link (`target="_blank"`, `rel="noopener noreferrer"`, new-tab announcement) | Pass |
| Mobile menu open/Escape close | Pass |
| Text-size control | Pass |
| Ticker pause | Pass |
| Skip-link focus | Pass |

## Waiting on the school

Before these pages can be published as fact, the school must supply:

1. Verified history, mission and vision copy.
2. The weekly meal menu.
3. Approved staff list (beyond the principal), designations, qualifications and
   photo consent.
4. Current admission notification, eligibility, dates and fees.
5. Group-specific subject combinations and the assessment calendar.
6. Dated circulars, forms and examination documents.
7. Approved activity and event photographs with consent and descriptive alt
   text.
8. Confirmation that the supplied reference screenshots represent the school.
