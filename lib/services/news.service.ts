import { db, isUuid, iso, type Row } from "./_shared";
import type { AdminNews } from "@/lib/types";

/** News table access. Used by both the admin panel and the public site. */

function rowToNews(r: Row): AdminNews {
  return {
    id: String(r.id),
    slug: String(r.slug),
    title: String(r.title),
    title_en: String(r.title_en),
    title_jp: String(r.title_jp),
    summary: String(r.summary),
    summary_en: String(r.summary_en),
    summary_jp: String(r.summary_jp),
    content: String(r.content),
    content_en: String(r.content_en),
    content_jp: String(r.content_jp),
    category: r.category as AdminNews["category"],
    image: String(r.image),
    publishedAt: String(r.published_on), // published_at::text → YYYY-MM-DD
    extra: (r.extra as AdminNews["extra"]) ?? undefined,
    createdAt: iso(r.created_at),
    updatedAt: iso(r.updated_at),
  };
}

export async function listNews(): Promise<AdminNews[]> {
  const q = await db();
  const rows = await q`
    SELECT *, published_at::text AS published_on
    FROM news ORDER BY published_at DESC, created_at DESC`;
  return rows.map(rowToNews);
}

export async function getNews(id: string): Promise<AdminNews | undefined> {
  if (!isUuid(id)) return undefined;
  const q = await db();
  const rows = await q`SELECT *, published_at::text AS published_on FROM news WHERE id = ${id}`;
  return rows[0] ? rowToNews(rows[0]) : undefined;
}

export async function upsertNews(n: AdminNews): Promise<void> {
  const q = await db();
  await q`
    INSERT INTO news (
      id, slug, title, title_en, title_jp, summary, summary_en, summary_jp,
      content, content_en, content_jp, category, image, published_at, extra, created_at, updated_at
    ) VALUES (
      ${n.id}, ${n.slug}, ${n.title}, ${n.title_en}, ${n.title_jp},
      ${n.summary}, ${n.summary_en}, ${n.summary_jp},
      ${n.content}, ${n.content_en}, ${n.content_jp},
      ${n.category}, ${n.image}, ${n.publishedAt}, ${n.extra ? JSON.stringify(n.extra) : null}::jsonb,
      ${n.createdAt}, ${n.updatedAt}
    )
    ON CONFLICT (id) DO UPDATE SET
      title = EXCLUDED.title, title_en = EXCLUDED.title_en, title_jp = EXCLUDED.title_jp,
      summary = EXCLUDED.summary, summary_en = EXCLUDED.summary_en, summary_jp = EXCLUDED.summary_jp,
      content = EXCLUDED.content, content_en = EXCLUDED.content_en, content_jp = EXCLUDED.content_jp,
      category = EXCLUDED.category, image = EXCLUDED.image, published_at = EXCLUDED.published_at,
      extra = EXCLUDED.extra, updated_at = EXCLUDED.updated_at`;
}

export async function removeNews(id: string): Promise<AdminNews | undefined> {
  if (!isUuid(id)) return undefined;
  const q = await db();
  const rows = await q`DELETE FROM news WHERE id = ${id} RETURNING *, published_at::text AS published_on`;
  return rows[0] ? rowToNews(rows[0]) : undefined;
}

