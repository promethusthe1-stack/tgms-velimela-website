import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";

import { UPLOADS_DIR } from "@/lib/cms-store";

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
};

type RouteContext = {
  params: Promise<{ filename: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { filename } = await context.params;
  const safeName = path.basename(filename);

  if (!safeName || safeName !== filename) {
    return new Response("Invalid file name", { status: 400 });
  }

  const ext = path.extname(safeName).toLowerCase();
  const contentType = MIME_BY_EXT[ext];
  if (!contentType) {
    return new Response("Unsupported file type", { status: 400 });
  }

  const filePath = path.join(UPLOADS_DIR, safeName);
  if (!existsSync(filePath)) {
    return new Response("Not found", { status: 404 });
  }

  const buffer = await readFile(filePath);
  return new Response(buffer, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
