"use client";

import {
  CheckCircle2,
  ExternalLink,
  FilePlus,
  FileText,
  ImagePlus,
  KeyRound,
  LogOut,
  Plus,
  Trash2,
  UserCog,
  UserPlus,
  Users,
  Video,
} from "lucide-react";
import Link from "next/link";
import { useActionState, useRef, useState } from "react";

import {
  type ActionState,
  addAlbumVideoAction,
  addGalleryPhotoAction,
  addNoticeAction,
  addStaffMemberAction,
  deleteAlbumVideoAction,
  deleteGalleryPhotoAction,
  deleteNoticeAction,
  deleteStaffMemberAction,
  loginAdminAction,
  logoutAdminAction,
  updatePrincipalAction,
} from "@/app/admin/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { PlaceholderAlbum } from "@/content/placeholders";
import type {
  AlbumVideo,
  CmsNotice,
  GalleryPhoto,
  StaffCategory,
  StaffMember,
} from "@/lib/cms-store";

const INITIAL_STATE: ActionState = { ok: false, message: "" };

const CATEGORY_LABELS: Record<StaffCategory, string> = {
  leadership: "School leadership",
  teaching: "Teaching faculty",
  "non-teaching": "Non-teaching staff",
};

export function AdminLoginCard() {
  const [state, formAction, pending] = useActionState(
    loginAdminAction,
    INITIAL_STATE,
  );

  return (
    <Card className="mx-auto max-w-md p-6 sm:p-8">
      <div className="flex size-12 items-center justify-center rounded-xl bg-saffron-100 text-navy-900">
        <KeyRound aria-hidden="true" className="size-6" />
      </div>
      <h2 className="mt-4 font-serif text-2xl font-semibold text-navy-950">
        School Admin Sign In
      </h2>
      <p className="mt-1.5 text-sm leading-6 text-slate-600">
        Sign in with the school admin email and password to add staff profiles
        and upload gallery photographs.
      </p>

      <form action={formAction} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="admin-email"
            className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
          >
            Email
          </label>
          <input
            id="admin-email"
            name="email"
            type="email"
            required
            autoComplete="username"
            placeholder="name@school.edu"
            className="mt-2 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
          />
        </div>
        <div>
          <label
            htmlFor="admin-password"
            className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
          >
            Password
          </label>
          <input
            id="admin-password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            placeholder="Enter password"
            className="mt-2 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
          />
        </div>

        {state.message ? (
          <p
            role="alert"
            className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
          >
            {state.message}
          </p>
        ) : null}

        <Button type="submit" variant="primary" className="w-full" disabled={pending}>
          {pending ? "Signing in…" : "Open Admin Dashboard"}
        </Button>
      </form>
    </Card>
  );
}

type AdminDashboardProps = {
  staff: StaffMember[];
  gallery: GalleryPhoto[];
  albums: PlaceholderAlbum[];
  notices: CmsNotice[];
  videos: AlbumVideo[];
  principal: {
    name: string;
    qualification: string;
    photoUrl: string | null;
  };
};

export function AdminDashboard({
  staff,
  gallery,
  albums,
  notices,
  videos,
  principal,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<"staff" | "gallery" | "notices">("staff");
  const [albumFilter, setAlbumFilter] = useState<string>("all");

  const staffFormRef = useRef<HTMLFormElement>(null);
  const galleryFormRef = useRef<HTMLFormElement>(null);
  const noticeFormRef = useRef<HTMLFormElement>(null);

  const [staffState, staffAction, staffPending] = useActionState(
    async (prev: ActionState, formData: FormData) => {
      const result = await addStaffMemberAction(prev, formData);
      if (result.ok) {
        staffFormRef.current?.reset();
      }
      return result;
    },
    INITIAL_STATE,
  );

  const [galleryState, galleryAction, galleryPending] = useActionState(
    async (prev: ActionState, formData: FormData) => {
      const result = await addGalleryPhotoAction(prev, formData);
      if (result.ok) {
        galleryFormRef.current?.reset();
      }
      return result;
    },
    INITIAL_STATE,
  );

  const [noticeState, noticeAction, noticePending] = useActionState(
    async (prev: ActionState, formData: FormData) => {
      const result = await addNoticeAction(prev, formData);
      if (result.ok) {
        noticeFormRef.current?.reset();
      }
      return result;
    },
    INITIAL_STATE,
  );

  const [principalState, principalAction, principalPending] = useActionState(
    updatePrincipalAction,
    INITIAL_STATE,
  );

  const [videoState, videoAction, videoPending] = useActionState(
    async (prev: ActionState, formData: FormData) => {
      const result = await addAlbumVideoAction(prev, formData);
      if (result.ok) {
        galleryFormRef.current?.reset();
      }
      return result;
    },
    INITIAL_STATE,
  );

  const filteredGallery =
    albumFilter === "all"
      ? gallery
      : gallery.filter((photo) => photo.albumSlug === albumFilter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-xl border border-navy-100 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("staff")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-500 ${
              activeTab === "staff"
                ? "bg-navy-950 text-white shadow-sm"
                : "bg-paper text-navy-900 hover:bg-navy-50"
            }`}
          >
            <Users aria-hidden="true" className="size-4 text-saffron-400" />
            Manage Staff ({staff.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("gallery")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-500 ${
              activeTab === "gallery"
                ? "bg-navy-950 text-white shadow-sm"
                : "bg-paper text-navy-900 hover:bg-navy-50"
            }`}
          >
            <ImagePlus aria-hidden="true" className="size-4 text-saffron-400" />
            Manage Gallery Photos ({gallery.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("notices")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-500 ${
              activeTab === "notices"
                ? "bg-navy-950 text-white shadow-sm"
                : "bg-paper text-navy-900 hover:bg-navy-50"
            }`}
          >
            <FileText aria-hidden="true" className="size-4 text-saffron-400" />
            Manage Notices ({notices.length})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button asChild variant="outline" size="sm">
            <Link href="/faculty">
              View Faculty page
              <ExternalLink aria-hidden="true" className="size-3.5" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/gallery">
              View Gallery page
              <ExternalLink aria-hidden="true" className="size-3.5" />
            </Link>
          </Button>
          <form action={logoutAdminAction}>
            <Button type="submit" variant="ghost" size="sm">
              <LogOut aria-hidden="true" className="size-4" />
              Sign out
            </Button>
          </form>
        </div>
      </div>

      {activeTab === "staff" ? (
        <>
        <Card className="p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-lg bg-saffron-100 text-navy-900">
              <UserCog aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy-950">
                Principal profile
              </h2>
              <p className="text-xs text-slate-600">
                Update the name, qualifications and photograph shown on the
                homepage, About and Staff pages — for example when a new
                principal takes charge.
              </p>
            </div>
          </div>

          <form action={principalAction} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="principal-name"
                  className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                >
                  Principal’s name *
                </label>
                <input
                  id="principal-name"
                  name="name"
                  type="text"
                  required
                  defaultValue={principal.name}
                  className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
                />
              </div>
              <div>
                <label
                  htmlFor="principal-qualification"
                  className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                >
                  Qualifications
                </label>
                <input
                  id="principal-qualification"
                  name="qualification"
                  type="text"
                  defaultValue={principal.qualification}
                  placeholder="e.g. B.Sc, M.A., B.Ed."
                  className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="principal-photo"
                className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
              >
                Principal photograph (leave empty to keep the current one)
              </label>
              <input
                id="principal-photo"
                name="photo"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="mt-1.5 block w-full text-sm text-slate-600 file:mr-4 file:rounded-md file:border-0 file:bg-navy-50 file:px-3.5 file:py-2 file:text-xs file:font-semibold file:text-navy-900 hover:file:bg-navy-100"
              />
              <p className="mt-1 text-xs text-slate-500">
                Current photograph:{" "}
                {principal.photoUrl ? (
                  <a
                    href={principal.photoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-navy-800 underline underline-offset-4"
                  >
                    view
                  </a>
                ) : (
                  "default school photograph"
                )}
              </p>
            </div>

            {principalState.message ? (
              <div
                role="status"
                className={`flex items-start gap-2 rounded-md border px-3.5 py-2.5 text-xs font-medium ${
                  principalState.ok
                    ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                    : "border-red-200 bg-red-50 text-red-800"
                }`}
              >
                {principalState.ok ? (
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-emerald-700"
                  />
                ) : null}
                <span>{principalState.message}</span>
              </div>
            ) : null}

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={principalPending}
            >
              <Plus aria-hidden="true" />
              {principalPending ? "Updating Principal…" : "Update Principal Profile"}
            </Button>
          </form>
        </Card>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <Card className="p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-saffron-100 text-navy-900">
                <UserPlus aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-navy-950">
                  Add staff member
                </h2>
                <p className="text-xs text-slate-600">
                  Published immediately on the Faculty &amp; Staff page.
                </p>
              </div>
            </div>

            <form
              ref={staffFormRef}
              action={staffAction}
              className="mt-6 space-y-4"
            >
              <div>
                <label
                  htmlFor="staff-name"
                  className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                >
                  Full name *
                </label>
                <input
                  id="staff-name"
                  name="name"
                  type="text"
                  required
                  placeholder="e.g. K. Ramesh Kumar"
                  className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="staff-designation"
                    className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                  >
                    Designation / Role *
                  </label>
                  <input
                    id="staff-designation"
                    name="designation"
                    type="text"
                    required
                    placeholder="e.g. PGT Mathematics"
                    className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="staff-category"
                    className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                  >
                    Staff group *
                  </label>
                  <select
                    id="staff-category"
                    name="category"
                    defaultValue="teaching"
                    className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
                  >
                    <option value="teaching">Teaching faculty</option>
                    <option value="non-teaching">Non-teaching staff</option>
                    <option value="leadership">School leadership</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="staff-subject"
                    className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                  >
                    Subject / Department
                  </label>
                  <input
                    id="staff-subject"
                    name="subject"
                    type="text"
                    placeholder="e.g. Mathematics, Physics"
                    className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="staff-qualification"
                    className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                  >
                    Qualifications
                  </label>
                  <input
                    id="staff-qualification"
                    name="qualification"
                    type="text"
                    placeholder="e.g. M.Sc., B.Ed."
                    className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="staff-joining"
                  className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                >
                  Date of joining
                </label>
                <input
                  id="staff-joining"
                  name="joiningDate"
                  type="text"
                  placeholder="e.g. 14-09-2024"
                  className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
                />
              </div>

              <div>
                <label
                  htmlFor="staff-photo"
                  className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                >
                  Staff photograph (optional · JPG, PNG or WebP)
                </label>
                <input
                  id="staff-photo"
                  name="photo"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="mt-1.5 block w-full text-sm text-slate-600 file:mr-4 file:rounded-md file:border-0 file:bg-navy-50 file:px-3.5 file:py-2 file:text-xs file:font-semibold file:text-navy-900 hover:file:bg-navy-100"
                />
                <p className="mt-1 text-xs text-slate-500">
                  Leave empty to display the staff member’s initials instead.
                </p>
              </div>

              {staffState.message ? (
                <div
                  role="status"
                  className={`flex items-start gap-2 rounded-md border px-3.5 py-2.5 text-xs font-medium ${
                    staffState.ok
                      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                      : "border-red-200 bg-red-50 text-red-800"
                  }`}
                >
                  {staffState.ok ? (
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-emerald-700"
                    />
                  ) : null}
                  <span>{staffState.message}</span>
                </div>
              ) : null}

              <Button
                type="submit"
                variant="primary"
                className="w-full"
                disabled={staffPending}
              >
                <Plus aria-hidden="true" />
                {staffPending ? "Saving staff member…" : "Add staff member"}
              </Button>
            </form>
          </Card>

          <Card className="p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-navy-950">
                  Published staff directory
                </h2>
                <p className="text-xs text-slate-600">
                  Principal Mari Padma Latha is always shown at the top of the
                  Faculty page.
                </p>
              </div>
              <Badge variant="soft">{staff.length} added</Badge>
            </div>

            {staff.length === 0 ? (
              <div className="mt-6 rounded-lg border border-dashed border-navy-200 bg-paper p-8 text-center">
                <Users
                  aria-hidden="true"
                  className="mx-auto size-8 text-navy-700"
                />
                <p className="mt-3 text-sm font-semibold text-navy-950">
                  No additional staff members added yet
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Use the form on the left to add teaching and non-teaching
                  staff. They will appear on the public Faculty page right away.
                </p>
              </div>
            ) : (
              <ul className="mt-6 divide-y divide-navy-100">
                {staff.map((member) => (
                  <li
                    key={member.id}
                    className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      {member.photoUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={member.photoUrl}
                          alt={member.name}
                          className="size-12 shrink-0 rounded-full border border-navy-200 object-cover object-top"
                        />
                      ) : (
                        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-navy-900 font-serif text-sm font-semibold text-saffron-300">
                          {getInitials(member.name)}
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="truncate font-serif text-base font-semibold text-navy-950">
                          {member.name}
                        </p>
                        <p className="text-xs font-medium text-slate-700">
                          {member.designation}
                          {member.subject ? ` · ${member.subject}` : ""}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-2">
                          <Badge variant="outline" className="text-[0.6rem]">
                            {CATEGORY_LABELS[member.category]}
                          </Badge>
                          {member.qualification ? (
                            <span className="text-[0.68rem] text-slate-500">
                              {member.qualification}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    <form action={deleteStaffMemberAction}>
                      <input type="hidden" name="id" value={member.id} />
                      <Button
                        type="submit"
                        variant="outline"
                        size="sm"
                        aria-label={`Remove ${member.name}`}
                      >
                        <Trash2 aria-hidden="true" className="size-3.5 text-red-700" />
                        Remove
                      </Button>
                    </form>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
        </>
      ) : activeTab === "gallery" ? (
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <Card className="p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-saffron-100 text-navy-900">
                <ImagePlus aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-navy-950">
                  Upload gallery photograph
                </h2>
                <p className="text-xs text-slate-600">
                  Published immediately in the selected album and gallery page.
                </p>
              </div>
            </div>

            <form
              ref={galleryFormRef}
              action={galleryAction}
              className="mt-6 space-y-4"
            >
              <div>
                <label
                  htmlFor="gallery-album"
                  className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                >
                  Select album *
                </label>
                <select
                  id="gallery-album"
                  name="albumSlug"
                  required
                  defaultValue={albums[0]?.slug}
                  className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
                >
                  {albums.map((album) => (
                    <option key={album.slug} value={album.slug}>
                      {album.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="gallery-photo"
                  className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                >
                  Photographs * (select multiple · JPG, PNG or WebP · max 8 MB each)
                </label>
                <input
                  id="gallery-photo"
                  name="photo"
                  type="file"
                  required
                  multiple
                  accept="image/jpeg,image/png,image/webp"
                  className="mt-1.5 block w-full text-sm text-slate-600 file:mr-4 file:rounded-md file:border-0 file:bg-navy-50 file:px-3.5 file:py-2 file:text-xs file:font-semibold file:text-navy-900 hover:file:bg-navy-100"
                />
                <p className="mt-1 text-xs text-slate-500">
                  All selected photos share one album, caption, date and
                  description. When uploading several, each photo gets a number
                  after the caption (e.g. “Science lab 1”, “Science lab 2”).
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="gallery-title"
                    className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                  >
                    Caption / Title *
                  </label>
                  <input
                    id="gallery-title"
                    name="title"
                    type="text"
                    required
                    placeholder="e.g. Science laboratory session"
                    className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="gallery-date"
                    className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                  >
                    Date or academic year
                  </label>
                  <input
                    id="gallery-date"
                    name="dateLabel"
                    type="text"
                    defaultValue="2026–2027"
                    placeholder="e.g. August 2026"
                    className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2.5 rounded-md border border-navy-100 bg-paper p-3 text-xs leading-5 text-slate-700">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  className="mt-0.5 size-4 rounded border-navy-300 text-navy-900 focus:ring-saffron-500"
                />
                <span>
                  I confirm this photograph is approved by the school for public
                  display and has required consent where students are
                  identifiable.
                </span>
              </label>

              {galleryState.message ? (
                <div
                  role="status"
                  className={`flex items-start gap-2 rounded-md border px-3.5 py-2.5 text-xs font-medium ${
                    galleryState.ok
                      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                      : "border-red-200 bg-red-50 text-red-800"
                  }`}
                >
                  {galleryState.ok ? (
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-emerald-700"
                    />
                  ) : null}
                  <span>{galleryState.message}</span>
                </div>
              ) : null}

              <Button
                type="submit"
                variant="primary"
                className="w-full"
                disabled={galleryPending}
              >
                <Plus aria-hidden="true" />
                {galleryPending ? "Uploading photograph…" : "Upload photograph"}
              </Button>
            </form>
          </Card>

          <Card className="p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-saffron-100 text-navy-900">
                <Video aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-navy-950">
                  Album video (YouTube)
                </h2>
                <p className="text-xs text-slate-600">
                  One video per album, shown on the album page.
                </p>
              </div>
            </div>

            <form action={videoAction} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="video-album"
                  className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                >
                  Select album *
                </label>
                <select
                  id="video-album"
                  name="albumSlug"
                  required
                  defaultValue={albums[0]?.slug}
                  className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
                >
                  {albums.map((album) => (
                    <option key={album.slug} value={album.slug}>
                      {album.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="video-url"
                  className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                >
                  YouTube link *
                </label>
                <input
                  id="video-url"
                  name="youtubeUrl"
                  type="url"
                  required
                  placeholder="https://www.youtube.com/watch?v=…"
                  className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
                />
              </div>

              <div>
                <label
                  htmlFor="video-caption"
                  className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                >
                  Caption
                </label>
                <input
                  id="video-caption"
                  name="caption"
                  type="text"
                  placeholder="e.g. Annual day highlights 2026"
                  className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
                />
              </div>

              {videoState.message ? (
                <div
                  role="status"
                  className={`flex items-start gap-2 rounded-md border px-3.5 py-2.5 text-xs font-medium ${
                    videoState.ok
                      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                      : "border-red-200 bg-red-50 text-red-800"
                  }`}
                >
                  {videoState.ok ? (
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-emerald-700"
                    />
                  ) : null}
                  <span>{videoState.message}</span>
                </div>
              ) : null}

              <Button
                type="submit"
                variant="primary"
                className="w-full"
                disabled={videoPending}
              >
                <Plus aria-hidden="true" />
                {videoPending ? "Saving video…" : "Save album video"}
              </Button>
            </form>

            {videos.length > 0 ? (
              <ul className="mt-6 divide-y divide-navy-100 border-t border-navy-100">
                {videos.map((video) => {
                  const albumTitle =
                    albums.find((a) => a.slug === video.albumSlug)?.title ??
                    video.albumSlug;
                  return (
                    <li
                      key={video.id}
                      className="flex items-center justify-between gap-3 py-3 first:border-t-0"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-navy-950">
                          {albumTitle}
                        </p>
                        <p className="truncate text-[0.68rem] text-slate-500">
                          {video.caption}
                        </p>
                      </div>
                      <form action={deleteAlbumVideoAction}>
                        <input type="hidden" name="id" value={video.id} />
                        <Button
                          type="submit"
                          variant="outline"
                          size="sm"
                          aria-label={`Remove video for ${albumTitle}`}
                        >
                          <Trash2
                            aria-hidden="true"
                            className="size-3.5 text-red-700"
                          />
                          Remove
                        </Button>
                      </form>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </Card>

          <Card className="p-6 sm:p-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-navy-950">
                  Uploaded gallery photographs
                </h2>
                <p className="text-xs text-slate-600">
                  Filter by album or remove photographs at any time.
                </p>
              </div>
              <select
                aria-label="Filter photos by album"
                value={albumFilter}
                onChange={(e) => setAlbumFilter(e.target.value)}
                className="rounded-md border border-navy-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-950 outline-none focus:ring-2 focus:ring-saffron-500"
              >
                <option value="all">All albums ({gallery.length})</option>
                {albums.map((album) => {
                  const count = gallery.filter(
                    (item) => item.albumSlug === album.slug,
                  ).length;
                  return (
                    <option key={album.slug} value={album.slug}>
                      {album.title} ({count})
                    </option>
                  );
                })}
              </select>
            </div>

            {filteredGallery.length === 0 ? (
              <div className="mt-6 rounded-lg border border-dashed border-navy-200 bg-paper p-8 text-center">
                <ImagePlus
                  aria-hidden="true"
                  className="mx-auto size-8 text-navy-700"
                />
                <p className="mt-3 text-sm font-semibold text-navy-950">
                  No photographs uploaded yet
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Upload a photograph on the left to publish it into the chosen
                  gallery album.
                </p>
              </div>
            ) : (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {filteredGallery.map((photo) => {
                  const albumTitle =
                    albums.find((a) => a.slug === photo.albumSlug)?.title ??
                    photo.albumSlug;
                  return (
                    <div
                      key={photo.id}
                      className="overflow-hidden rounded-lg border border-navy-100 bg-paper"
                    >
                      <div className="relative aspect-[16/10] bg-navy-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={photo.imageUrl}
                          alt={photo.altText}
                          className="size-full object-cover"
                        />
                      </div>
                      <div className="p-3.5">
                        <Badge variant="soft" className="text-[0.58rem]">
                          {albumTitle}
                        </Badge>
                        <p className="mt-1.5 font-serif text-base font-semibold text-navy-950">
                          {photo.title}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {photo.dateLabel}
                        </p>
                        <div className="mt-3 flex justify-end">
                          <form action={deleteGalleryPhotoAction}>
                            <input type="hidden" name="id" value={photo.id} />
                            <Button
                              type="submit"
                              variant="outline"
                              size="sm"
                              aria-label={`Delete ${photo.title}`}
                            >
                              <Trash2
                                aria-hidden="true"
                                className="size-3.5 text-red-700"
                              />
                              Delete
                            </Button>
                          </form>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <Card className="p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-saffron-100 text-navy-900">
                <FilePlus aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-navy-950">
                  Publish a notice
                </h2>
                <p className="text-xs text-slate-600">
                  Appears immediately on the Notices page and homepage.
                </p>
              </div>
            </div>

            <form
              ref={noticeFormRef}
              action={noticeAction}
              className="mt-6 space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="notice-title"
                    className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                  >
                    Notice title *
                  </label>
                  <input
                    id="notice-title"
                    name="title"
                    type="text"
                    required
                    placeholder="e.g. Holiday on account of…"
                    className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="notice-type"
                    className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                  >
                    Category *
                  </label>
                  <select
                    id="notice-type"
                    name="type"
                    defaultValue="general"
                    className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
                  >
                    <option value="general">General</option>
                    <option value="admissions">Admissions</option>
                    <option value="examination">Examination</option>
                    <option value="event">Event</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="notice-summary"
                  className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                >
                  Short summary *
                </label>
                <input
                  id="notice-summary"
                  name="summary"
                  type="text"
                  required
                  placeholder="One line shown in notice lists"
                  className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
                />
              </div>

              <div>
                <label
                  htmlFor="notice-date"
                  className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                >
                  Date label
                </label>
                <input
                  id="notice-date"
                  name="dateLabel"
                  type="text"
                  placeholder="e.g. 05 Dec 2026 — defaults to today"
                  className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
                />
              </div>

              <div>
                <label
                  htmlFor="notice-body"
                  className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                >
                  Full notice text (one paragraph per line)
                </label>
                <textarea
                  id="notice-body"
                  name="body"
                  rows={6}
                  placeholder={"First paragraph…\nSecond paragraph…"}
                  className="mt-1.5 w-full rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 outline-none focus:border-navy-700 focus:ring-2 focus:ring-saffron-500"
                />
              </div>

              <div>
                <label
                  htmlFor="notice-pdf"
                  className="block text-xs font-bold tracking-[0.08em] text-navy-950 uppercase"
                >
                  Attach PDF circular (optional · max 5 MB)
                </label>
                <input
                  id="notice-pdf"
                  name="pdf"
                  type="file"
                  accept="application/pdf"
                  className="mt-1.5 block w-full text-sm text-slate-600 file:mr-4 file:rounded-md file:border-0 file:bg-navy-50 file:px-3.5 file:py-2 file:text-xs file:font-semibold file:text-navy-900 hover:file:bg-navy-100"
                />
              </div>

              <label className="flex items-center gap-2.5 text-xs leading-5 text-slate-700">
                <input
                  type="checkbox"
                  name="pinned"
                  className="size-4 rounded border-navy-300 text-navy-900 focus:ring-saffron-500"
                />
                Pin this notice to the top of the list
              </label>

              {noticeState.message ? (
                <div
                  role="status"
                  className={`flex items-start gap-2 rounded-md border px-3.5 py-2.5 text-xs font-medium ${
                    noticeState.ok
                      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                      : "border-red-200 bg-red-50 text-red-800"
                  }`}
                >
                  {noticeState.ok ? (
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-emerald-700"
                    />
                  ) : null}
                  <span>{noticeState.message}</span>
                </div>
              ) : null}

              <Button
                type="submit"
                variant="primary"
                className="w-full"
                disabled={noticePending}
              >
                <Plus aria-hidden="true" />
                {noticePending ? "Publishing notice…" : "Publish notice"}
              </Button>
            </form>
          </Card>

          <Card className="p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-navy-950">
                  Published notices
                </h2>
                <p className="text-xs text-slate-600">
                  Shown on the public Notices page and homepage.
                </p>
              </div>
              <Badge variant="soft">{notices.length} published</Badge>
            </div>

            {notices.length === 0 ? (
              <div className="mt-6 rounded-lg border border-dashed border-navy-200 bg-paper p-8 text-center">
                <FileText
                  aria-hidden="true"
                  className="mx-auto size-8 text-navy-700"
                />
                <p className="mt-3 text-sm font-semibold text-navy-950">
                  No notices published yet
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Use the form on the left to publish dated circulars and
                  announcements.
                </p>
              </div>
            ) : (
              <ul className="mt-6 divide-y divide-navy-100">
                {notices.map((notice) => (
                  <li
                    key={notice.id}
                    className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="outline" className="text-[0.6rem]">
                          {notice.label}
                        </Badge>
                        {notice.pinned ? (
                          <span className="text-[0.58rem] font-bold tracking-[0.08em] text-saffron-800 uppercase">
                            Pinned
                          </span>
                        ) : null}
                        <span className="text-[0.68rem] text-slate-500">
                          {notice.dateLabel}
                        </span>
                      </div>
                      <p className="mt-1 font-serif text-base font-semibold text-navy-950">
                        {notice.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-slate-600">
                        {notice.summary}
                      </p>
                    </div>
                    <form action={deleteNoticeAction}>
                      <input type="hidden" name="id" value={notice.id} />
                      <Button
                        type="submit"
                        variant="outline"
                        size="sm"
                        aria-label={`Delete notice ${notice.title}`}
                      >
                        <Trash2
                          aria-hidden="true"
                          className="size-3.5 text-red-700"
                        />
                        Delete
                      </Button>
                    </form>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
