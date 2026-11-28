// Imports the original static news (data/news.json) into the news table.
// Idempotent: articles whose slug already exists are left untouched.
//   node --env-file=.env db/seed-news.mjs
import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE || process.env.DATABASE_URL;
if (!url) throw new Error("Set DATABASE in .env");
const sql = neon(url);

for (const stmt of readFileSync(new URL("./schema.sql", import.meta.url), "utf8").split(";")) {
  if (stmt.replace(/--.*$/gm, "").trim()) await sql.query(stmt);
}

const articles = JSON.parse(readFileSync(new URL("../data/news.json", import.meta.url), "utf8"));

// Flat text for the admin editor: lead, then each section's heading + paragraphs.
const flatten = (a, lang) =>
  [
    a.body.lead[lang],
    ...a.body.sections.flatMap((s) => [s.heading?.[lang], ...s.paragraphs.map((p) => p[lang])]),
  ]
    .filter(Boolean)
    .join("\n\n");

let added = 0;
for (const a of articles) {
  const extra = { body: a.body, author: a.author, readTime: a.readTime, tags: a.tags };
  const rows = await sql`
    INSERT INTO news (id, slug, title, title_en, title_jp, summary, summary_en, summary_jp,
                      content, content_en, content_jp, category, image, published_at, extra)
    VALUES (${randomUUID()}, ${a.slug}, ${a.title.mn}, ${a.title.en}, ${a.title.ja},
            ${a.excerpt.mn}, ${a.excerpt.en}, ${a.excerpt.ja},
            ${flatten(a, "mn")}, ${flatten(a, "en")}, ${flatten(a, "ja")},
            ${a.category}, ${a.coverImage}, ${a.publishedAt}, ${JSON.stringify(extra)}::jsonb)
    ON CONFLICT (slug) DO NOTHING RETURNING id`;
  if (rows.length) added++;
  console.log(rows.length ? "added  " : "exists ", a.slug);
}
console.log(`Done: ${added} added, ${articles.length - added} already present.`);
