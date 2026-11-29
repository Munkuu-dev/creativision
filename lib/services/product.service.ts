import { db, isUuid, iso, optional, type Row } from "./_shared";
import type { AdminProduct } from "@/lib/types";

/** Products table access. Used by both the admin panel and the public site. */

function rowToProduct(r: Row): AdminProduct {
  return {
    id: String(r.id),
    slug: String(r.slug),
    name: String(r.name),
    name_en: String(r.name_en),
    name_jp: String(r.name_jp),
    description: String(r.description),
    description_en: String(r.description_en),
    description_jp: String(r.description_jp),
    // Rows saved under the former categories count as general products.
    category: r.category === "kenis" ? "kenis" : "general",
    subject: r.subject as AdminProduct["subject"],
    image: String(r.image),
    manualPdf: optional(r.manual_pdf),
    videoUrl: optional(r.video_url),
    extra: (r.extra as AdminProduct["extra"]) ?? undefined,
    createdAt: iso(r.created_at),
    updatedAt: iso(r.updated_at),
  };
}

export async function listProducts(): Promise<AdminProduct[]> {
  const q = await db();
  const rows = await q`SELECT * FROM products ORDER BY created_at DESC`;
  return rows.map(rowToProduct);
}

export async function getProduct(id: string): Promise<AdminProduct | undefined> {
  if (!isUuid(id)) return undefined;
  const q = await db();
  const rows = await q`SELECT * FROM products WHERE id = ${id}`;
  return rows[0] ? rowToProduct(rows[0]) : undefined;
}

export async function upsertProduct(p: AdminProduct): Promise<void> {
  const q = await db();
  await q`
    INSERT INTO products (
      id, slug, name, name_en, name_jp, description, description_en, description_jp,
      category, subject, image, manual_pdf, video_url, extra, created_at, updated_at
    ) VALUES (
      ${p.id}, ${p.slug}, ${p.name}, ${p.name_en}, ${p.name_jp},
      ${p.description}, ${p.description_en}, ${p.description_jp},
      ${p.category}, ${p.subject}, ${p.image}, ${p.manualPdf ?? null}, ${p.videoUrl ?? null},
      ${p.extra ? JSON.stringify(p.extra) : null}::jsonb, ${p.createdAt}, ${p.updatedAt}
    )
    ON CONFLICT (id) DO UPDATE SET
      name = EXCLUDED.name, name_en = EXCLUDED.name_en, name_jp = EXCLUDED.name_jp,
      description = EXCLUDED.description, description_en = EXCLUDED.description_en,
      description_jp = EXCLUDED.description_jp, category = EXCLUDED.category,
      subject = EXCLUDED.subject, image = EXCLUDED.image, manual_pdf = EXCLUDED.manual_pdf,
      video_url = EXCLUDED.video_url, extra = EXCLUDED.extra, updated_at = EXCLUDED.updated_at`;
}

export async function removeProduct(id: string): Promise<AdminProduct | undefined> {
  if (!isUuid(id)) return undefined;
  const q = await db();
  const rows = await q`DELETE FROM products WHERE id = ${id} RETURNING *`;
  return rows[0] ? rowToProduct(rows[0]) : undefined;
}

