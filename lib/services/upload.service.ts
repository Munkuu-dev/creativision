import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import { deleteObject, putObject } from "@/lib/s3";

/** File uploads (images, PDFs) stored in S3 and served by app/uploads/[...path]. */

export const STORAGE_DIR = path.join(process.cwd(), "storage");
export const UPLOADS_DIR = path.join(STORAGE_DIR, "uploads");

export const IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/avif": ".avif",
};
export const PDF_TYPES: Record<string, string> = { "application/pdf": ".pdf" };

export const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB
export const MAX_PDF_BYTES = 50 * 1024 * 1024; // 50 MB

/** Uploads a file to S3 and returns its URL (e.g. "/uploads/abc.pdf"), served by app/uploads. */
export async function saveUpload(file: File, allowed: Record<string, string>): Promise<string> {
  const ext = allowed[file.type];
  if (!ext) throw new Error(`Unsupported file type: ${file.type || "unknown"}`);
  const name = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
  await putObject(`uploads/${name}`, Buffer.from(await file.arrayBuffer()), file.type);
  return `/uploads/${name}`;
}

/** Deletes a previously uploaded file. Ignores URLs that are not ours. */
export async function deleteUpload(url: string | undefined): Promise<void> {
  if (!url?.startsWith("/uploads/")) return;
  const name = path.basename(url);
  try {
    await deleteObject(`uploads/${name}`);
  } catch (err) {
    console.error("[uploads] Failed to delete", name, err);
  }
  // Legacy files saved on local disk before the move to S3.
  await fs.unlink(path.join(UPLOADS_DIR, name)).catch(() => {});
}
