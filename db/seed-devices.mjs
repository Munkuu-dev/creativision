// Imports the original static devices (data/devices.json) into the products table.
// Idempotent: products whose slug already exists are left untouched.
//   node --env-file=.env db/seed-devices.mjs
import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE || process.env.DATABASE_URL;
if (!url) throw new Error("Set DATABASE in .env");
const sql = neon(url);

for (const stmt of readFileSync(new URL("./schema.sql", import.meta.url), "utf8").split(";")) {
  if (stmt.replace(/--.*$/gm, "").trim()) await sql.query(stmt);
}

const devices = JSON.parse(readFileSync(new URL("../data/devices.json", import.meta.url), "utf8"));
let added = 0;
for (const d of devices) {
  const extra = {
    modelNumber: d.modelNumber,
    shortDescription: d.shortDescription,
    images: d.images,
    specs: d.specs,
    features: d.features,
    tags: d.tags,
    featured: d.featured,
  };
  // Seed manual paths (/docs/*.pdf) point at files that do not exist, so they are not imported.
  const rows = await sql`
    INSERT INTO products (id, slug, name, name_en, name_jp, description, description_en, description_jp,
                          category, subject, image, manual_pdf, video_url, extra)
    VALUES (${randomUUID()}, ${d.slug}, ${d.name.mn}, ${d.name.en}, ${d.name.ja},
            ${d.fullDescription.mn}, ${d.fullDescription.en}, ${d.fullDescription.ja},
            ${d.category}, ${d.subject}, ${d.images[0]}, ${null}, ${d.videoUrl ?? null}, ${JSON.stringify(extra)}::jsonb)
    ON CONFLICT (slug) DO NOTHING RETURNING id`;
  if (rows.length) added++;
  console.log(rows.length ? "added  " : "exists ", d.slug);
}
console.log(`Done: ${added} added, ${devices.length - added} already present.`);
