# TGMS Velimela — School Website

A proposed website for **Telangana Model School & Junior College, Velimela**, built
with Next.js, TypeScript and Tailwind CSS. The project is being delivered in
phases: a visual design system and public shell first, then the full page set,
CMS, API and deployment hardening.

> **Design preview.** Admissions dates, staff profiles beyond the principal and
> statistics are still being verified. The school name, principal, welcome copy,
> principal’s message, contact details, official codes, seat numbers and approved
> campus, principal and government photographs have been supplied by the school.
> The site is marked `noindex` until launch approval.

---

## Current status

| Phase | Scope | Status |
|---|---|---|
| 1 | Discovery, workspace setup, architecture plan | Complete |
| 2 | Design system and responsive public visual shell | Complete |
| 3 | Full public page set and content states | Complete |
| 4 | Admin CMS and authentication | Not started |
| 5 | API, database and enquiry handling | Not started |
| 6 | Media pipeline (Cloudinary) | Not started |
| 7 | SEO, accessibility and performance hardening | Not started |
| 8 | Monitoring, deployment and security audit | Not started |

Phase 2 deliverables:

- Design tokens, typography and global styles
- Responsive header, navigation, ticker and footer
- Placeholder homepage composition
- Internal design-system reference at `/design-system`
- Placeholder privacy and terms routes, custom 404
- Typed content model and placeholder content registry
- Accessibility controls (text size, skip link, pause ticker, mobile drawer)

Phase 3 deliverables:

- Real routes for About, Academics, Admissions, Faculty, Notices, Events,
  Gallery, Downloads and Contact
- Notice, event and gallery album detail pages with static params
- Shared breadcrumbs, page hero, page CTA, content notice and empty state
- Disabled enquiry form previews on Admissions and Contact
- CGG online-admissions block with the official portal link
- Route-level loading skeleton, error boundary and custom not-found page
- Primary navigation rewired to real routes with active state
- Route crawler and multi-route responsive checks

Documentation:

- [`docs/phase-2-design-system.md`](docs/phase-2-design-system.md) — design
  decisions, tokens, component inventory and QA evidence
- [`docs/phase-2-content-model.md`](docs/phase-2-content-model.md) — content
  entities, indexes, roles, publication workflow, enquiry privacy and upload rules
- [`docs/phase-3-public-pages.md`](docs/phase-3-public-pages.md) — route
  inventory, shared components, content states and Phase 3 verification

---

## Tech stack

- **Framework:** Next.js 16.4.6 (App Router, Turbopack, Cache Components)
- **UI:** React 19.3, TypeScript
- **Styling:** Tailwind CSS 4.3 with `@theme` design tokens
- **Icons:** lucide-react
- **Primitives:** Radix Dialog/Slot, class-variance-authority, clsx, tailwind-merge
- **Fonts:** Source Serif 4 (headings) and Inter (body), self-hosted via `next/font`

Planned for later phases: Express API, MongoDB, Cloudinary, cookie-based
authentication with Argon2 hashing, RBAC, rate limiting and audit logging.

---

## Local setup

Requirements: Node.js 22 or newer (the project is developed against Node 26).

```bash
npm install
cp .env.example .env.local   # optional; defaults to localhost:3000
npm run dev
```

Open <http://localhost:3000>. The internal design reference is at
<http://localhost:3000/design-system>.

Environment variables:

| Variable | Purpose | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical metadata base URL | `http://localhost:3000` |
| `NEXT_PUBLIC_API_URL` | Public API base URL (later phase) | Not set |

Do not commit real credentials. Production secrets belong in the hosting
provider’s environment settings.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create an optimised production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript without emitting files |
| `npm run check` | Lint and typecheck together |
| `npm run check:routes` | Crawl all public routes, check status/h1/lang/skip link/overflow/console |
| `npm run check:responsive` | Check horizontal overflow at 390/768/1024/1281px and refresh screenshots |
| `npm run check:interactions` | Check mobile menu, text size, ticker pause and skip link |

The responsive and interaction scripts use `puppeteer-core` with the local
Chrome installation. Override the browser path with `CHROME_PATH` if needed:

```bash
CHROME_PATH="C:\Program Files\Google\Chrome\Application\chrome.exe" npm run check:responsive
```

A dev server must be running at `http://localhost:3000` (or set `TARGET_URL`).

---

## Project structure

```
src/
  app/                     App Router routes and global styles
    page.tsx               Homepage composition
    about/, academics/     About and academic pathways
    admissions/, faculty/  Admissions guidance and staff structure
    notices/, events/      List pages plus [slug] detail pages
    gallery/, downloads/   Album grid, album detail and document library
    contact/               Contact routes and enquiry preview
    design-system/         Internal component and token reference
    privacy/, terms/       Placeholder legal routes
    loading.tsx, error.tsx Route skeleton and error boundary
  components/
    brand/                 Placeholder crest
    site/                  Header, footer, nav, ticker, page hero, CTA, notices
    ui/                    Buttons, badges, cards, inputs, media placeholders
  config/                  Site identity and navigation configuration
  content/                 Clearly labelled placeholder content
  lib/                     Utilities
  types/                   Content, enquiry and admin model types
scripts/                   Route, responsive and interaction checks
docs/                      Phase documentation and preview screenshots
public/images/             Temporary campus illustration
```

---

## Content and placeholder policy

- Placeholder text is labelled as pending in the UI.
- No statistics, achievements or affiliations are invented.
- The school name, village, district, principal, welcome copy, principal’s
  message, phone, email, office hours, academic year, establishment date, board,
  management, UDISE and college codes, seat numbers, subject list, vocational
  trades and intermediate groups are supplied by the school.
- Reference-site content and photography are **not** reused.
- Public navigation uses real routes; there are no dead links.
- Notice, event and gallery detail pages use placeholder data and explicit
  “pending” states.
- Downloads stay empty until verified files are supplied.
- The site is `noindex, nofollow` and shows a persistent “Design preview” ribbon.

For the full privacy and content rules see
[`docs/phase-2-content-model.md`](docs/phase-2-content-model.md).

---

## Verification (Phase 3)

| Check | Result |
|---|---|
| Production build | Pass — 32 static/partial routes |
| ESLint | Pass |
| TypeScript | Pass |
| Route crawl (`check:routes`) | 27/27 routes pass |
| Lighthouse accessibility (home, admissions, notice detail, contact) | 100 |
| Lighthouse best practices (same routes) | 100 |
| Lighthouse SEO (same routes) | 63 — only failure is intentional `noindex` |
| Horizontal overflow at 390/768/1024/1281px | None on sampled key routes |
| Mobile navigation open/Escape close | Pass |
| Text-size control | Pass |
| Ticker pause | Pass |
| Skip link focus | Pass |

Preview screenshots: [`docs/preview-desktop.png`](docs/preview-desktop.png),
[`docs/preview-mobile.png`](docs/preview-mobile.png), the homepage
[hero](docs/preview-home-hero.png), the
[government strip](docs/preview-government-band.png), the admissions CGG block
([desktop](docs/preview-admissions-cgg-block.png),
[mobile](docs/preview-admissions-cgg-block-mobile.png)) and the homepage
admissions band ([`docs/preview-home-admissions.png`](docs/preview-home-admissions.png)).

Phase 2 Lighthouse accessibility, best-practices and SEO scores remain 100 on
the preview routes. Phase 3 Lighthouse audits were sampled on the homepage,
admissions, a notice detail page and contact.

Lighthouse SEO 63 on the preview is expected: the only failing audit is
`is-crawlable`, because the site is intentionally `noindex` until launch
approval. It is not an unresolved production SEO defect.

---

## Known limitations

- No CMS, database, API or enquiry submission yet.
- Some school content (history, mission, staff profiles) is still pending.
- Approved photographs of the campus, principal and Telangana government
  leadership are published; other staff and activity photographs are pending.
- Notice, event and gallery detail pages use placeholder data only.
- Legal pages are placeholders pending school/legal review.
- No authentication, admin dashboard or file uploads yet.
- No production deployment or domain configuration.
- The project is not in version control (Git is unavailable in the current
  environment).

---

## Next phase

Phase 4 adds the admin layer:

1. Authentication with secure cookie sessions, Argon2 hashing and RBAC.
2. Admin dashboard for notices, events, gallery albums, downloads and pages.
3. Draft/review/publish workflow with audit logging.
4. Enquiry inbox and status handling.
5. Cloudinary upload pipeline with file type, size and consent checks.
6. MongoDB models, indexes and validation matching the Phase 2 content model.

Phase 4 also needs the real content pack and assets from the school before the
public copy can be finalised.
