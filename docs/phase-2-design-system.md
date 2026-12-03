# Phase 2 — Design System and Visual Shell

**Status:** Implemented and verified locally  
**Project:** TGMS Velimela website  
**Framework:** Next.js 16.4.6, React 19.3, Tailwind CSS 4.3  
**Last verified:** 30 November 2026

---

## 1. Deliverables

Phase 2 established the visual language and reusable frontend foundation:

- Brand configuration in `src/config/site.ts`
- Navigation and explore-link configuration
- Tailwind design tokens in `src/app/globals.css`
- Placeholder school crest
- Responsive government-style utility bar
- School identity header
- Sticky desktop navigation
- Accessible mobile navigation using Radix Dialog
- Announcement ticker with pause control
- Responsive hero composition
- School profile, statistics, values, academic pathway, facility, notice, activity, gallery and admissions sections
- Footer with government links and inquiry/contact placeholders
- Internal design system reference at `/design-system`
- Placeholder privacy and terms routes
- Custom 404 page
- Typed public content model definitions
- Phase 2 placeholder content registry

The homepage is a **design composition**, not yet connected to a CMS or database. Nav links use in-page anchors so there are no dead routes during Phase 2.

---

## 2. Design direction

The website is intended to feel:

- Institutional and trustworthy
- Calm rather than decorative
- Editorial rather than corporate
- Clearly related to a Telangana government school
- Legible for parents on low-end mobile devices
- Serious enough for official notices, admissions and compliance content

The design does **not** copy the reference website’s logos, photographs, statistics or credentials. It borrows the general visual language of a government school site: navy structure, saffron accent, serif headings and a formal header/footer.

---

## 3. Design tokens

### Colour

| Token | Hex | Intended use |
|---|---|---|
| `navy-950` | `#071C33` | Footer, darkest surfaces, primary text |
| `navy-900` | `#0B2A4A` | Header, primary buttons, official surfaces |
| `navy-800` | `#17334E` | Hover states, secondary dark surfaces |
| `navy-700` | `#213E59` | Dark text on light backgrounds |
| `navy-100` | `#DFE8F1` | Borders, quiet surfaces |
| `navy-50` | `#F2F6FA` | Tinted backgrounds |
| `saffron-500` | `#F3A712` | Primary accent, active navigation, key CTA |
| `saffron-400` | `#F8B51E` | Accent on dark backgrounds |
| `saffron-100` | `#FFF0C6` | Icon containers, value chips |
| `paper` | `#F7F8FA` | Alternating light sections |
| `mist` | `#EDF3F8` | Alternate cool section background |
| `white` | `#FFFFFF` | Primary reading surface |

Rules:

- Saffron is never used as normal body text on white.
- Saffron 800 is used for small eyebrow text on light backgrounds.
- Text is not made smaller than 12px for essential content.
- Status colours must always be paired with text.
- Contrast is checked after changes using Lighthouse/Axe.

### Typography

- **Display and headings:** Source Serif 4
  - Self-hosted by `next/font/google`
  - Weights used: 400, 500, 600, 700
- **Body and UI:** Inter
  - Self-hosted by `next/font/google`
  - Range: 400–700

Scale:

- Hero display: fluid from ~2.5rem to 4rem
- Section heading: fluid from ~1.9rem to 2.7rem
- Card headings: 1.125rem to 1.5rem
- Body: 0.875rem to 1rem, with generous leading
- Small text/captions: 0.625rem to 0.75rem

### Shape and elevation

- Border radius:
  - Buttons/inputs: `0.375rem`
  - Cards and panels: `0.75rem`
  - Pills: full
- Borders: 1px navy/slate neutrals
- Shadows: quiet, low-opacity and only used for elevation cues
- Avoid heavy gradients, neon colours and generic AI-style glow effects

### Spacing

- Base unit: 4px
- Section padding: 4rem mobile, 5rem tablet, 6rem desktop
- Card padding: 1.25rem to 2rem
- Maximum content width: 1240px
- Narrow text width: 900px

---

## 4. Responsive behavior

Breakpoints follow Tailwind defaults:

| Width | Behaviour |
|---|---|
| `< 640px` | Single-column content, stacked hero, mobile drawer navigation |
| `640–1023px` | Two-column cards, compact header, mobile drawer |
| `1024–1279px` | Full desktop navigation, two-column feature layouts |
| `1280px+` | Four-column statistics, wider gutters |

Verification performed at:

- 390px
- 768px
- 1024px
- 1281px

No horizontal document overflow was detected at any of these widths.

---

## 5. Page shell

### Utility bar

- Government identity
- Accessible text-size controls
- Hidden on no devices; compact on mobile

### School header

- Placeholder crest
- School name and location
- UDISE+/college code placeholders
- Office-hours placeholder
- Admission enquiry CTA on desktop
- Mobile navigation trigger

### Primary navigation

- Desktop links visible at `lg`
- Active Home state
- Mobile drawer with focus handling and Escape close

### Footer

- School identity
- Contact placeholders
- Explore links
- Government portals
- Privacy, terms and accessibility links
- Back-to-top control

---

## 6. Component inventory

Implemented in `src/components/ui`:

- `Button` — primary, gold, outline, ghost, light, WhatsApp and disabled states
- `Badge` — soft, gold, outline, success, danger, navigation
- `Card` / `CardContent`
- `Container`
- `SectionHeading`
- `Input`
- `Textarea`
- `Select`
- `Field`
- `MediaPlaceholder`
- `ContentIcon`

Site components:

- `SiteHeader`
- `SiteFooter`
- `PreviewRibbon`
- `AccessibilityControls`
- `MobileNav`
- `NoticeTicker`
- `LegalPlaceholder`
- `Crest`

---

## 7. Accessibility design decisions

- One `h1` per page.
- Sections use semantic headings in order.
- Visible skip link.
- Keyboard focus ring on all interactive controls.
- Mobile menu built with Radix Dialog for focus trapping and Escape handling.
- Motion respects `prefers-reduced-motion`.
- Ticker includes a visible pause/resume control.
- Text-size controls update root font size without requiring page reload.
- Inputs have visible labels; placeholders are not used as labels.
- Error state styling is supported with `aria-invalid`.
- Images/placeholders have descriptive labels or are marked decorative.
- The decorative campus illustration is an SVG with a descriptive title/description in the asset.
- Government and external links use `rel="noreferrer noopener"`.

Saffron 800 was introduced for small light-background text after the first Lighthouse audit found insufficient contrast on smaller saffron labels.

---

## 8. Placeholder policy

The site is currently marked as a design preview:

- A preview ribbon appears at the top of every page.
- Metadata is set to `noindex, nofollow` until launch approval.
- The footer states that content and credentials require approval.
- Contact details, names, counts and credentials use explicit placeholders.
- No reference-site achievements, photos, staff names or school statistics are presented as facts.

This policy should be removed only after the school verifies all public content.

---

## 9. QA evidence

| Check | Result |
|---|---|
| `npm run build` | PASS |
| `npm run lint` | PASS |
| `npm run typecheck` | PASS |
| Home Lighthouse accessibility | 100 |
| Home Lighthouse best practices | 100 |
| Home Lighthouse SEO | 100 |
| Design-system Lighthouse accessibility | 100 |
| Design-system Lighthouse best practices | 100 |
| Design-system Lighthouse SEO | 100 |
| Horizontal overflow at 390/768/1024/1281 | None detected |
| Mobile menu opens | PASS |
| Mobile menu closes with Escape | PASS |
| Text-size control updates root size | PASS |
| Ticker pause control | PASS |
| Skip link becomes visible on focus | PASS |

Screenshots generated locally:

- `docs/preview-desktop.png`
- `docs/preview-mobile.png`

Lighthouse SEO 100 on the preview does not mean production SEO is complete. The site is intentionally `noindex` until verified content and a real domain are available.

---

## 10. Known limitations at the end of Phase 2

- No CMS or database wiring yet.
- No real school information or photographs.
- No API or enquiry submission.
- Public routes are homepage anchors, not separate pages.
- Legal pages contain placeholders only.
- Admin dashboard not started.
- Authentication not started.
- Cloudinary not connected.
- Production deployment not performed.
- Search, sitemap and structured data not finalised.

These are expected Phase 4–9 deliverables.

---

## 11. Next phase

Phase 3 should:

1. Confirm and replace school identity placeholders.
2. Add the full public route structure.
3. Build the remaining public pages using the established design system.
4. Add realistic content states: empty, loading, error and not-found.
5. Keep all placeholder content labelled until verified.

The design system should be extended, not replaced, as new requirements appear.
