"use server";

import { createHash } from "node:crypto";

import { revalidatePath, updateTag } from "next/cache";
import { cookies } from "next/headers";

import { placeholderAlbums } from "@/content/placeholders";
import {
  createAlbumVideo,
  createGalleryPhoto,
  createNotice,
  createStaffMember,
  deleteAlbumVideoById,
  deleteGalleryPhotoById,
  deleteNoticeById,
  deleteStaffMemberById,
  extractYouTubeId,
  getPrincipalOverride,
  saveUploadedFile,
  saveUploadedImage,
  updatePrincipal,
  type NoticeType,
  type StaffCategory,
} from "@/lib/cms-store";

const SESSION_COOKIE = "tgms_admin_session";

// Simple in-memory brute-force protection: 5 failed attempts per 10 minutes.
const loginAttempts = { count: 0, windowStart: 0 };
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 10 * 60 * 1000;

function isLoginBlocked(): boolean {
  if (Date.now() - loginAttempts.windowStart > WINDOW_MS) {
    loginAttempts.count = 0;
    loginAttempts.windowStart = Date.now();
  }
  return loginAttempts.count >= MAX_ATTEMPTS;
}

function recordFailedAttempt(): void {
  if (Date.now() - loginAttempts.windowStart > WINDOW_MS) {
    loginAttempts.count = 0;
    loginAttempts.windowStart = Date.now();
  }
  loginAttempts.count += 1;
}

function resetAttempts(): void {
  loginAttempts.count = 0;
  loginAttempts.windowStart = Date.now();
}

function getAdminEmail(): string {
  return (
    process.env.ADMIN_EMAIL?.trim().toLowerCase() ||
    "tgms.rcpuram.mdk@gmail.com"
  );
}

function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD?.trim() || "tgms49032";
}

function getExpectedToken(): string {
  return createHash("sha256")
    .update(`tgms-velimela-admin:${getAdminEmail()}:${getAdminPassword()}`)
    .digest("hex");
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  return token === getExpectedToken();
}

export type ActionState = {
  ok: boolean;
  message: string;
};

export async function loginAdminAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (isLoginBlocked()) {
    return {
      ok: false,
      message: "Too Many Failed Attempts. Please Wait 10 Minutes And Try Again.",
    };
  }

  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return {
      ok: false,
      message: "Enter the admin email address and password.",
    };
  }

  if (email !== getAdminEmail() || password !== getAdminPassword()) {
    recordFailedAttempt();
    return {
      ok: false,
      message: "Incorrect email or password. Please check with the school office.",
    };
  }

  resetAttempts();

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, getExpectedToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });

  revalidatePath("/admin");
  return { ok: true, message: "Signed in to the school admin panel." };
}

export async function logoutAdminAction(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
  revalidatePath("/admin");
}

const VALID_STAFF_CATEGORIES: StaffCategory[] = [
  "leadership",
  "teaching",
  "non-teaching",
];

export async function updatePrincipalAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, message: "Your Session Expired. Please Sign In Again." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const qualification = String(formData.get("qualification") ?? "").trim();
  const photoEntry = formData.get("photo");

  if (!name) {
    return { ok: false, message: "Please Enter The Principal’s Name." };
  }

  const current = await getPrincipalOverride();

  let photoUrl: string | null = current?.photoUrl ?? null;
  if (photoEntry instanceof File && photoEntry.size > 0) {
    try {
      photoUrl = await saveUploadedFile(photoEntry, "staff");
    } catch (error) {
      return {
        ok: false,
        message:
          error instanceof Error
            ? error.message
            : "Could Not Save The Principal Photograph.",
      };
    }
  }

  await updatePrincipal(
    { name, qualification, photoUrl },
    current?.photoUrl ?? null,
  );

  updateTag("cms-principal");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/faculty");
  revalidatePath("/admin");

  return {
    ok: true,
    message: `Principal Profile Updated: ${name}.`,
  };
}

export async function addStaffMemberAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, message: "Your session expired. Please sign in again." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const designation = String(formData.get("designation") ?? "").trim();
  const rawCategory = String(
    formData.get("category") ?? "teaching",
  ).trim() as StaffCategory;
  const subject = String(formData.get("subject") ?? "").trim();
  const qualification = String(formData.get("qualification") ?? "").trim();
  const joiningDate = String(formData.get("joiningDate") ?? "").trim();
  const photoEntry = formData.get("photo");

  if (!name || !designation) {
    return {
      ok: false,
      message: "Staff name and designation are required.",
    };
  }

  const category: StaffCategory = VALID_STAFF_CATEGORIES.includes(rawCategory)
    ? rawCategory
    : "teaching";

  let photoUrl: string | null = null;
  if (photoEntry instanceof File && photoEntry.size > 0) {
    try {
      photoUrl = await saveUploadedImage(photoEntry, "staff");
    } catch (error) {
      return {
        ok: false,
        message:
          error instanceof Error
            ? error.message
            : "Could not save staff photograph.",
      };
    }
  }

  await createStaffMember({
    name,
    designation,
    category,
    subject,
    qualification,
    joiningDate,
    photoUrl,
  });

  updateTag("cms-staff");
  revalidatePath("/faculty");
  revalidatePath("/admin");

  return {
    ok: true,
    message: `Added ${name} (${designation}) to the Faculty & Staff directory.`,
  };
}

export async function deleteStaffMemberAction(formData: FormData): Promise<void> {
  if (!(await isAdminAuthenticated())) {
    return;
  }

  const id = String(formData.get("id") ?? "").trim();
  if (!id) {
    return;
  }

  await deleteStaffMemberById(id);
  updateTag("cms-staff");
  revalidatePath("/faculty");
  revalidatePath("/admin");
}

export async function addGalleryPhotoAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, message: "Your session expired. Please sign in again." };
  }

  const albumSlug = String(formData.get("albumSlug") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const dateLabel =
    String(formData.get("dateLabel") ?? "").trim() || "2026–2027";
  const consentConfirmed = formData.get("consent") === "on";
  const files = formData
    .getAll("photo")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);

  const validAlbum = placeholderAlbums.some((album) => album.slug === albumSlug);
  if (!validAlbum) {
    return { ok: false, message: "Please select a valid gallery album." };
  }

  if (!title) {
    return { ok: false, message: "Please enter a short caption or title." };
  }

  if (!consentConfirmed) {
    return {
      ok: false,
      message:
        "Please confirm that the school has approved this photograph for publication.",
    };
  }

  if (files.length === 0) {
    return { ok: false, message: "Please choose at least one image file." };
  }

  const uploaded: { title: string; imageUrl: string }[] = [];
  try {
    for (const [index, file] of files.entries()) {
      const imageUrl = await saveUploadedImage(file, "gallery");
      const photoTitle =
        files.length > 1 ? `${title} ${index + 1}` : title;
      uploaded.push({ title: photoTitle, imageUrl });
    }
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Could not upload gallery photographs.",
    };
  }

  for (const item of uploaded) {
    await createGalleryPhoto({
      albumSlug,
      title: item.title,
      altText: title,
      dateLabel,
      imageUrl: item.imageUrl,
    });
  }

  updateTag("cms-gallery");
  revalidatePath("/gallery");
  revalidatePath(`/gallery/${albumSlug}`);
  revalidatePath("/");
  revalidatePath("/admin");

  return {
    ok: true,
    message:
      uploaded.length === 1
        ? `Uploaded “${uploaded[0].title}” to the gallery.`
        : `Uploaded ${uploaded.length} photographs to the gallery.`,
  };
}

export async function deleteGalleryPhotoAction(
  formData: FormData,
): Promise<void> {
  if (!(await isAdminAuthenticated())) {
    return;
  }

  const id = String(formData.get("id") ?? "").trim();
  if (!id) {
    return;
  }

  await deleteGalleryPhotoById(id);
  updateTag("cms-gallery");
  revalidatePath("/gallery");
  revalidatePath("/");
  revalidatePath("/admin");
}

const VALID_NOTICE_TYPES: NoticeType[] = [
  "general",
  "admissions",
  "examination",
  "event",
  "urgent",
];

const NOTICE_LABELS: Record<NoticeType, string> = {
  general: "General",
  admissions: "Admissions",
  examination: "Examination",
  event: "Event",
  urgent: "Urgent",
};

export async function addNoticeAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, message: "Your session expired. Please sign in again." };
  }

  const title = String(formData.get("title") ?? "").trim();
  const summary = String(formData.get("summary") ?? "").trim();
  const dateLabel = String(formData.get("dateLabel") ?? "").trim();
  const bodyRaw = String(formData.get("body") ?? "").trim();
  const pinned = formData.get("pinned") === "on";
  const rawType = String(formData.get("type") ?? "general").trim() as NoticeType;
  const pdfEntry = formData.get("pdf");

  if (!title || !summary) {
    return {
      ok: false,
      message: "Notice title and summary are required.",
    };
  }

  const type: NoticeType = VALID_NOTICE_TYPES.includes(rawType)
    ? rawType
    : "general";

  const body = bodyRaw
    ? bodyRaw
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
    : [];

  let pdfUrl: string | null = null;
  if (pdfEntry instanceof File && pdfEntry.size > 0) {
    try {
      pdfUrl = await saveUploadedFile(pdfEntry, "notice");
    } catch (error) {
      return {
        ok: false,
        message:
          error instanceof Error
            ? error.message
            : "Could not attach the PDF circular.",
      };
    }
  }

  await createNotice({
    label: NOTICE_LABELS[type],
    type,
    title,
    summary,
    dateLabel: dateLabel || new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    pinned,
    body,
    pdfUrl,
  });

  updateTag("cms-notices");
  revalidatePath("/notices");
  revalidatePath("/");
  revalidatePath("/admin");

  return { ok: true, message: `Published notice “${title}”.` };
}

export async function deleteNoticeAction(formData: FormData): Promise<void> {
  if (!(await isAdminAuthenticated())) {
    return;
  }

  const id = String(formData.get("id") ?? "").trim();
  if (!id) {
    return;
  }

  await deleteNoticeById(id);
  updateTag("cms-notices");
  revalidatePath("/notices");
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function addAlbumVideoAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, message: "Your session expired. Please sign in again." };
  }

  const albumSlug = String(formData.get("albumSlug") ?? "").trim();
  const youtubeUrl = String(formData.get("youtubeUrl") ?? "").trim();
  const caption = String(formData.get("caption") ?? "").trim();

  if (!placeholderAlbums.some((album) => album.slug === albumSlug)) {
    return { ok: false, message: "Please select a valid gallery album." };
  }

  const videoId = extractYouTubeId(youtubeUrl);
  if (!videoId) {
    return {
      ok: false,
      message:
        "Please paste a valid YouTube link (youtube.com/watch?v=…, youtu.be/… or Shorts).",
    };
  }

  await createAlbumVideo({
    albumSlug,
    youtubeUrl: `https://www.youtube.com/watch?v=${videoId}`,
    caption: caption || "School video",
  });

  updateTag("cms-videos");
  revalidatePath("/gallery");
  revalidatePath(`/gallery/${albumSlug}`);
  revalidatePath("/admin");

  return { ok: true, message: "Album video saved." };
}

export async function deleteAlbumVideoAction(
  formData: FormData,
): Promise<void> {
  if (!(await isAdminAuthenticated())) {
    return;
  }

  const id = String(formData.get("id") ?? "").trim();
  if (!id) {
    return;
  }

  await deleteAlbumVideoById(id);
  updateTag("cms-videos");
  revalidatePath("/gallery");
  revalidatePath("/admin");
}
