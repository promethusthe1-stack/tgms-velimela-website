import { randomUUID } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

import { cacheLife, cacheTag } from "next/cache";

const BLOB_TOKEN = process.env.BLOB_READ_WRITE_TOKEN;
const IS_BLOB_MODE = Boolean(BLOB_TOKEN);

type BlobClient = typeof import("@vercel/blob");

let blobClientPromise: Promise<BlobClient> | null = null;

async function getBlobClient(): Promise<BlobClient> {
  blobClientPromise ??= import("@vercel/blob");
  return blobClientPromise;
}

const DB_BLOB_KEY = "cms-data.json";

export type StaffCategory = "leadership" | "teaching" | "non-teaching";

export type StaffMember = {
  id: string;
  name: string;
  designation: string;
  category: StaffCategory;
  subject: string;
  qualification: string;
  joiningDate: string;
  photoUrl: string | null;
  createdAt: string;
};

export type GalleryPhoto = {
  id: string;
  albumSlug: string;
  title: string;
  altText: string;
  dateLabel: string;
  imageUrl: string;
  createdAt: string;
};

export type NoticeType = "admissions" | "examination" | "general" | "event" | "urgent";

export type CmsNotice = {
  id: string;
  label: string;
  type: NoticeType;
  title: string;
  summary: string;
  dateLabel: string;
  pinned: boolean;
  body: string[];
  pdfUrl: string | null;
  createdAt: string;
};

export type PrincipalOverride = {
  name: string;
  qualification: string;
  photoUrl: string | null;
};

type CmsDatabase = {
  staff: StaffMember[];
  gallery: GalleryPhoto[];
  notices: CmsNotice[];
  albumVideos: AlbumVideo[];
  principal: PrincipalOverride | null;
};

export type AlbumVideo = {
  id: string;
  albumSlug: string;
  youtubeUrl: string;
  caption: string;
  createdAt: string;
};

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "cms-data.json");
export const UPLOADS_DIR = path.join(DATA_DIR, "uploads");

const INITIAL_DB: CmsDatabase = {
  staff: [],
  gallery: [],
  notices: [],
  albumVideos: [],
  principal: null,
};

async function ensureStorage(): Promise<void> {
  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, { recursive: true });
  }
  if (!existsSync(UPLOADS_DIR)) {
    await mkdir(UPLOADS_DIR, { recursive: true });
  }
  if (!existsSync(DB_PATH)) {
    await writeFile(DB_PATH, JSON.stringify(INITIAL_DB, null, 2), "utf8");
  }
}

async function readDatabase(): Promise<CmsDatabase> {
  if (IS_BLOB_MODE) {
    try {
      const { list } = await getBlobClient();
      const { blobs } = await list({ prefix: DB_BLOB_KEY, limit: 1 });
      if (blobs.length === 0) {
        return { ...INITIAL_DB };
      }
      const response = await fetch(blobs[0].url, { cache: "no-store" });
      const parsed = (await response.json()) as Partial<CmsDatabase>;
      return {
        staff: Array.isArray(parsed.staff) ? parsed.staff : [],
        gallery: Array.isArray(parsed.gallery) ? parsed.gallery : [],
        notices: Array.isArray(parsed.notices) ? parsed.notices : [],
        albumVideos: Array.isArray(parsed.albumVideos)
          ? parsed.albumVideos
          : [],
        principal: parsed.principal ?? null,
      };
    } catch {
      return { ...INITIAL_DB };
    }
  }

  await ensureStorage();
  try {
    const raw = await readFile(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<CmsDatabase>;
    return {
      staff: Array.isArray(parsed.staff) ? parsed.staff : [],
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : [],
      notices: Array.isArray(parsed.notices) ? parsed.notices : [],
      albumVideos: Array.isArray(parsed.albumVideos) ? parsed.albumVideos : [],
      principal: parsed.principal ?? null,
    };
  } catch {
    return { ...INITIAL_DB };
  }
}

async function writeDatabase(db: CmsDatabase): Promise<void> {
  if (IS_BLOB_MODE) {
    const { put } = await getBlobClient();
    await put(DB_BLOB_KEY, JSON.stringify(db, null, 2), {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
      token: BLOB_TOKEN,
    });
    return;
  }

  await ensureStorage();
  await writeFile(DB_PATH, JSON.stringify(db, null, 2), "utf8");
}

export async function getStaffMembers(): Promise<StaffMember[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("cms-staff");

  const db = await readDatabase();
  return db.staff;
}

export async function getGalleryPhotos(): Promise<GalleryPhoto[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("cms-gallery");

  const db = await readDatabase();
  return db.gallery;
}

export async function getNotices(): Promise<CmsNotice[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("cms-notices");

  const db = await readDatabase();
  return db.notices;
}

export async function getAlbumVideos(): Promise<AlbumVideo[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("cms-videos");

  const db = await readDatabase();
  return db.albumVideos;
}

export async function getPrincipalOverride(): Promise<PrincipalOverride | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("cms-principal");

  const db = await readDatabase();
  return db.principal;
}

export function extractYouTubeId(url: string): string | null {
  const trimmed = url.trim();
  const patterns = [
    /(?:youtube\.com\/watch\?(?:.*&)?v=)([\w-]{11})/,
    /(?:youtu\.be\/)([\w-]{11})/,
    /(?:youtube\.com\/shorts\/)([\w-]{11})/,
    /(?:youtube\.com\/embed\/)([\w-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match?.[1]) return match[1];
  }
  return null;
}

const ALLOWED_MIME_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "application/pdf": ".pdf",
};

const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8 MB
const MAX_PDF_BYTES = 5 * 1024 * 1024; // 5 MB

export async function saveUploadedFile(
  file: File,
  prefix: "staff" | "gallery" | "notice",
): Promise<string> {
  await ensureStorage();

  const ext = ALLOWED_MIME_TYPES[file.type];
  if (!ext) {
    throw new Error(
      file.type === "application/pdf"
        ? "Only PDF files are supported for documents."
        : "Please upload a JPG, PNG or WebP image file.",
    );
  }

  const maxBytes = ext === ".pdf" ? MAX_PDF_BYTES : MAX_IMAGE_BYTES;
  if (file.size > maxBytes) {
    throw new Error(
      ext === ".pdf"
        ? "PDF file size must be under 5 MB."
        : "Image file size must be under 8 MB.",
    );
  }

  const filename = `${prefix}-${Date.now()}-${randomUUID().slice(0, 8)}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  if (IS_BLOB_MODE) {
    const { put } = await getBlobClient();
    const blob = await put(`uploads/${filename}`, buffer, {
      access: "public",
      contentType: file.type,
      token: BLOB_TOKEN,
    });
    return blob.url;
  }

  const destination = path.join(UPLOADS_DIR, filename);
  await writeFile(destination, buffer);

  return `/api/uploads/${filename}`;
}

export async function saveUploadedImage(
  file: File,
  prefix: "staff" | "gallery",
): Promise<string> {
  return saveUploadedFile(file, prefix);
}

export async function removeUploadedImage(url: string | null): Promise<void> {
  if (!url) {
    return;
  }

  if (url.startsWith("http")) {
    try {
      const { del } = await getBlobClient();
      await del(url, { token: BLOB_TOKEN });
    } catch {
      // Ignore deletion failures in blob mode
    }
    return;
  }

  if (!url.startsWith("/api/uploads/")) {
    return;
  }
  const filename = path.basename(url);
  const filePath = path.join(UPLOADS_DIR, filename);
  if (existsSync(filePath)) {
    try {
      await unlink(filePath);
    } catch {
      // Ignore file removal errors
    }
  }
}

export async function createStaffMember(
  input: Omit<StaffMember, "id" | "createdAt">,
): Promise<StaffMember> {
  const db = await readDatabase();
  const member: StaffMember = {
    ...input,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
  };
  db.staff.push(member);
  await writeDatabase(db);
  return member;
}

export async function deleteStaffMemberById(id: string): Promise<void> {
  const db = await readDatabase();
  const existing = db.staff.find((item) => item.id === id);
  if (existing?.photoUrl) {
    await removeUploadedImage(existing.photoUrl);
  }
  db.staff = db.staff.filter((item) => item.id !== id);
  await writeDatabase(db);
}

export async function createGalleryPhoto(
  input: Omit<GalleryPhoto, "id" | "createdAt">,
): Promise<GalleryPhoto> {
  const db = await readDatabase();
  const photo: GalleryPhoto = {
    ...input,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
  };
  db.gallery.unshift(photo);
  await writeDatabase(db);
  return photo;
}

export async function deleteGalleryPhotoById(id: string): Promise<void> {
  const db = await readDatabase();
  const existing = db.gallery.find((item) => item.id === id);
  if (existing?.imageUrl) {
    await removeUploadedImage(existing.imageUrl);
  }
  db.gallery = db.gallery.filter((item) => item.id !== id);
  await writeDatabase(db);
}

export async function createNotice(
  input: Omit<CmsNotice, "id" | "createdAt">,
): Promise<CmsNotice> {
  const db = await readDatabase();
  const notice: CmsNotice = {
    ...input,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
  };
  db.notices.unshift(notice);
  await writeDatabase(db);
  return notice;
}

export async function deleteNoticeById(id: string): Promise<void> {
  const db = await readDatabase();
  db.notices = db.notices.filter((item) => item.id !== id);
  await writeDatabase(db);
}

export async function createAlbumVideo(
  input: Omit<AlbumVideo, "id" | "createdAt">,
): Promise<AlbumVideo> {
  const db = await readDatabase();
  const video: AlbumVideo = {
    ...input,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
  };
  db.albumVideos = db.albumVideos.filter((v) => v.albumSlug !== input.albumSlug);
  db.albumVideos.push(video);
  await writeDatabase(db);
  return video;
}

export async function deleteAlbumVideoById(id: string): Promise<void> {
  const db = await readDatabase();
  db.albumVideos = db.albumVideos.filter((item) => item.id !== id);
  await writeDatabase(db);
}

export async function updatePrincipal(
  input: PrincipalOverride,
  previousPhotoUrl: string | null,
): Promise<void> {
  const db = await readDatabase();
  if (previousPhotoUrl && previousPhotoUrl !== input.photoUrl) {
    await removeUploadedImage(previousPhotoUrl);
  }
  db.principal = input;
  await writeDatabase(db);
}
