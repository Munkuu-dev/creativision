import { promises as fs } from "fs";
import path from "path";
import { UPLOADS_DIR } from "@/lib/services/upload.service";
import { getObject } from "@/lib/s3";

const CONTENT_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".pdf": "application/pdf",
};

/** Serves files uploaded through the admin panel from S3 (falling back to legacy local files). */
export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const segments = (await params).path;
  // Only flat file names are ever written, so reject anything nested or odd.
  if (segments.length !== 1) return new Response("Not found", { status: 404 });
  const name = path.basename(segments[0]);
  const type = CONTENT_TYPES[path.extname(name).toLowerCase()];
  if (name !== segments[0] || !type) return new Response("Not found", { status: 404 });

  try {
    const data = (await getObject(`uploads/${name}`)) ?? (await fs.readFile(path.join(UPLOADS_DIR, name)));
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": type,
        "Content-Length": String(data.length),
        // File names are unique per upload, so they can be cached forever.
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
        ...(type === "application/pdf" ? { "Content-Disposition": `inline; filename="${name}"` } : {}),
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
