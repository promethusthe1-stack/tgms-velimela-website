# Phase 2 — Content Model and CMS Specification

**Status:** Design specification (implementation begins in Phase 4)
**Related code:** `src/types/content.ts`, `src/content/placeholders.ts`, `src/config/site.ts`
**Last updated:** 30 November 2026

---

## 1. Purpose

This document defines the data the website must manage, so the public pages,
the admin dashboard, the API and the database all agree on the same shape
before any of them are built.

**No schema here is final.** Field names may change when the API is
implemented, but the information captured, the privacy rules and the
publication workflow should not change without a documented decision.

Guiding rules:

- Collect the minimum personal data needed to answer an enquiry.
- Publish only content that has been verified by the school.
- Every public record has a publication status, an owner and timestamps.
- Every image and document is owned, licensed or approved before publication.
- Nothing in the preview is treated as verified school information.

---

## 2. Content entities

### 2.1 `PageContent`

Editable long-form pages: About, Academics, Admissions, Facilities,
Contact and similar.

| Field | Type | Notes |
|---|---|---|
| `slug` | string | Unique, lower-case, URL-safe |
| `title` | string | Page heading (`h1`) |
| `eyebrow` | string? | Short label above the heading |
| `summary` | string | Intro paragraph and meta-description fallback |
| `heroImage` | string? | Cloudinary public ID or URL |
| `sections` | PageSection[] | Ordered, typed content blocks |
| `seo` | SeoFields | See §5 |
| `meta` | ContentMeta | Status and audit fields |

Section types:

- `richText` — heading + body (sanitised HTML or structured blocks)
- `cards` — heading + optional body + repeated card items
- `stats` — heading + label/value/note items

**Rule:** statistics may only be published when the school supplies the
verified figure and the date it was verified. Placeholder dashes are the
default.

### 2.2 `Announcement`

Notices, circulars, examination schedules and urgent updates.

| Field | Type | Notes |
|---|---|---|
| `id` | string | Stable identifier |
| `title`, `slug` | string | Public title and permalink |
| `type` | enum | general, admissions, examination, holiday, event, urgent |
| `summary` | string | List-view text |
| `body` | string | Full notice content |
| `pinned` | boolean | Shown in the ticker/homepage first |
| `publishedAt` | date? | Visible date |
| `expiresAt` | date? | Hide automatically after this date |
| `attachmentIds` | string[]? | Linked `DownloadableDocument` records |
| `seo`, `meta` | objects | See §5 and §6 |

When more notices are active than the homepage can show, order by
`pinned` then `publishedAt` descending.

### 2.3 `SchoolEvent`

Calendar events shown on the homepage and an events page.

Fields: `title`, `slug`, `summary`, `startsAt`, `endsAt?`, `venue?`,
`coverImage?`, `seo`, `meta`.

`endsAt` must be greater than or equal to `startsAt`. Past events remain
available but are not promoted on the homepage.

### 2.4 `FacultyMember`

Staff directory. Displayed only when verified and consented.

Fields: `name`, `designation`, `subject?`, `qualifications?`, `biography?`,
`photo?`, `staffType` (`teaching` | `non-teaching`), `displayOrder`, `meta`.

**Rule:** no invented qualifications or designations. Staff may be omitted
from the public site on request.

### 2.5 `GalleryAlbum` and `GalleryImage`

Albums contain ordered images.

`GalleryAlbum`: `title`, `slug`, `description?`, `coverImage?`,
`displayOrder`, `meta`.

`GalleryImage`: `albumId`, `title?`, `altText` (required), `imageUrl`,
`publicId?`, `caption?`, `displayOrder`, `meta`.

**Rules:**

- `altText` is mandatory for every non-decorative image.
- Images showing identifiable students require documented consent.
- Albums are hidden (not deleted) when withdrawn.

### 2.6 `DownloadableDocument`

PDFs, forms and circulars offered for download.

Fields: `title`, `category` (admissions, examination, circular, curriculum,
form, other), `fileUrl`, `publicId?`, `fileType`, `fileSizeBytes`, `meta`.

Only PDF, DOCX, XLSX and image types are accepted. Executable files are
rejected at upload.

### 2.7 `HomeBanner`

Optional hero rotation.

Fields: `eyebrow?`, `heading`, `body?`, `image?`, `primaryCta?`,
`secondaryCta?`, `displayOrder`, `enabled`, `meta`.

Only one banner is shown at a time in the current design. `enabled: false`
keeps a banner in the CMS without publishing it.

### 2.8 `SiteSettings`

Single global record: school name, short name, address, phone, email,
WhatsApp, office hours, UDISE+ code, college code, map URL, social links
and default SEO fields.

These values currently live in `src/config/site.ts` as placeholders. In
production they are read from the database and cached.

### 2.9 `AdmissionEnquiry`

Submitted through the public admissions form.

| Field | Required | Notes |
|---|---|---|
| `studentFullName` | yes | Child’s name |
| `dateOfBirth` | no | Used only for eligibility checks |
| `gender` | no | Includes “prefer not to say” |
| `classSeekingAdmission` | yes | Constrained list |
| `category` | no | Only if officially collected |
| `parentGuardianName` | yes | Primary contact |
| `motherName` | no | |
| `parentMobile` | yes | 10-digit Indian mobile |
| `email` | no | |
| `previousSchool` | no | Free text |
| `address` | no | Free text |
| `consent` | yes | Must be `true` to accept |
| `status` | system | new, contacted, closed, spam |
| `assignedTo` | staff | Admin only |
| `adminNotes` | staff | Never public |
| `createdAt`, `updatedAt` | system | Audit |

### 2.10 `ContactEnquiry`

General contact form: `name`, `phone`, `message`, `consent`, plus the same
system fields as admissions.

### 2.11 `AdminUser`

| Field | Notes |
|---|---|
| `name`, `email` | Unique email |
| `role` | See §4 |
| `active` | Deactivated users cannot sign in |
| `lastLoginAt` | Audit |
| `createdAt`, `updatedAt` | Audit |

Passwords are never stored in this model; only an Argon2/bcrypt hash is
kept by the auth layer. Password hashes and session tokens are never
returned by the API.

---

## 3. Database indexes (MongoDB, planned)

| Collection | Index | Reason |
|---|---|---|
| `pages` | `{ slug: 1 }` unique | Route lookup |
| `announcements` | `{ meta.status: 1, pinned: -1, publishedAt: -1 }` | Homepage and list queries |
| `announcements` | `{ expiresAt: 1 }` | Expiry sweep |
| `events` | `{ startsAt: 1 }` | Upcoming/past filtering |
| `faculty` | `{ staffType: 1, displayOrder: 1 }` | Staff page order |
| `galleryAlbums` | `{ slug: 1 }` unique | Album lookup |
| `galleryImages` | `{ albumId: 1, displayOrder: 1 }` | Album contents |
| `documents` | `{ category: 1, createdAt: -1 }` | Downloads list |
| `admissionEnquiries` | `{ createdAt: -1 }` | Admin inbox |
| `admissionEnquiries` | `{ status: 1, createdAt: -1 }` | Filtered inbox |
| `contactEnquiries` | `{ status: 1, createdAt: -1 }` | Filtered inbox |
| `adminUsers` | `{ email: 1 }` unique | Sign-in |

Indexes are created by a migration script, not at request time.

---

## 4. Roles and permissions

| Capability | Super admin | School admin | Admissions staff | Content editor |
|---|---|---|---|---|
| Manage users and roles | ✅ | — | — | — |
| Manage site settings | ✅ | ✅ | — | — |
| Publish/unpublish any content | ✅ | ✅ | — | ✅ |
| Create/edit content | ✅ | ✅ | — | ✅ |
| View admission enquiries | ✅ | ✅ | ✅ | — |
| Update enquiry status/notes | ✅ | ✅ | ✅ | — |
| Export enquiries | ✅ | ✅ | — | — |
| Delete enquiries | ✅ | — | — | — |
| View audit log | ✅ | ✅ | — | — |

Enforcement happens on the server for every request. Hiding a button in the
UI is not authorisation.

---

## 5. SEO fields

`SeoFields` is shared by pages, announcements, events and settings:

| Field | Purpose |
|---|---|
| `title` | Overrides the default title template |
| `description` | Meta description, 120–160 characters |
| `ogImage` | Social share image (Cloudinary) |
| `canonicalPath` | Canonical URL path |
| `noIndex` | Excludes the record from indexing |

Defaults fall back to `SiteSettings.seo` and the page summary. Canonical
URLs are absolute and based on the production domain.

Structured data (School/Organization JSON-LD) is added in the SEO phase
using verified information only.

---

## 6. Publication workflow

```
draft ──review──▶ published ──withdraw──▶ archived
```

- **draft** — visible only in the admin dashboard.
- **published** — visible publicly and eligible for the sitemap.
- **archived** — hidden from the public site, retained for history.

Rules:

1. A record becomes public only when `meta.status === "published"` **and**
   `meta.publishedAt` is in the past.
2. Scheduled publishing uses `publishedAt`; no admin action is needed at
   the scheduled time.
3. Unpublishing is immediate and does not delete the record.
4. Deletion is a separate, confirmed action available to super admins.
5. Every status change records `updatedBy` and `updatedAt`.

The current preview is `noindex` and carries no published records.

---

## 7. Enquiry handling and data minimisation

- Collect only the fields listed in §2.9 and §2.10.
- Never ask for Aadhaar, bank details, passwords or identity documents
  through a public form.
- `consent` must be checked before submission; store the timestamp.
- Enquiries are readable only by authenticated staff with the right role.
- Enquiries are never rendered on public pages or included in sitemaps.
- Logs must not contain names, phone numbers or message bodies.
- Retention: define a retention period with the school (recommended
  12–24 months), then delete or anonymise.
- Export produces a staff-only file; access is logged.
- Spam protection uses rate limiting, a honeypot field and server-side
  validation — not a third-party tracker that profiles families.

---

## 8. File upload rules

Applies to images, PDFs and documents uploaded through the CMS.

| Rule | Value |
|---|---|
| Images | JPG, PNG, WebP; max 10 MB |
| Documents | PDF, DOCX, XLSX; max 20 MB |
| Executables | Rejected |
| Validation | MIME type and extension checked server-side |
| Storage | Cloudinary, folder per content type |
| Naming | Generated public IDs; original filenames not exposed |
| Alt text | Required for all informative images |
| Consent | Required for identifiable students |
| Deletion | Removes the Cloudinary asset and the database record together |

Images are transformed and served through Cloudinary with responsive
widths, modern formats and a sensible quality setting. Uploads never go
directly to the public site without review.

---

## 9. API surface (planned, Phase 5)

Read-only public endpoints:

- `GET /api/pages/:slug`
- `GET /api/announcements`
- `GET /api/announcements/:slug`
- `GET /api/events`
- `GET /api/faculty`
- `GET /api/gallery/albums`
- `GET /api/gallery/albums/:slug`
- `GET /api/documents`

Write endpoints (authenticated, role-checked):

- `POST /api/enquiries/admission`
- `POST /api/enquiries/contact`
- Admin CRUD for each content type
- `PATCH /api/admin/enquiries/:id`
- `POST /api/admin/uploads/signature`

Every write endpoint validates input, enforces roles and applies rate
limits. Responses never leak internal fields or personal data.

---

## 10. Open questions for the school

These must be answered before the CMS content is finalised:

1. Official school name, address, phone, email and office hours.
2. UDISE+ code and college code (or confirmation that they should be shown).
3. Which classes, streams and seats are offered in the current year.
4. Which achievements, facilities and staff may be published.
5. Consent process for photographs of students.
6. Enquiry retention period and who may access enquiries.
7. Whether a map embed and WhatsApp contact are approved.
8. Final privacy policy and terms, reviewed by the school.
