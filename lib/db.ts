import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

/**
 * Neon Postgres client (HTTP driver). Reads the connection string from
 * DATABASE (as in .env) or the conventional DATABASE_URL.
 */

let client: NeonQueryFunction<false, false> | null = null;

export function sql(): NeonQueryFunction<false, false> {
  if (!client) {
    const url = process.env.DATABASE || process.env.DATABASE_URL;
    if (!url) throw new Error("Database is not configured: set DATABASE in .env");
    client = neon(url);
  }
  return client;
}

/** Kept in sync with db/schema.sql. Idempotent, so safe to run on every cold start. */
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS products (
    id             uuid PRIMARY KEY,
    slug           text NOT NULL UNIQUE,
    name           text NOT NULL,
    name_en        text NOT NULL,
    name_jp        text NOT NULL,
    description    text NOT NULL,
    description_en text NOT NULL,
    description_jp text NOT NULL,
    category       text NOT NULL,
    subject        text NOT NULL,
    image          text NOT NULL,
    manual_pdf     text,
    video_url      text,
    created_at     timestamptz NOT NULL DEFAULT now(),
    updated_at     timestamptz NOT NULL DEFAULT now()
  )`,
  `ALTER TABLE products ADD COLUMN IF NOT EXISTS extra jsonb`,
  `CREATE TABLE IF NOT EXISTS news (
    id           uuid PRIMARY KEY,
    slug         text NOT NULL UNIQUE,
    title        text NOT NULL,
    title_en     text NOT NULL,
    title_jp     text NOT NULL,
    summary      text NOT NULL,
    summary_en   text NOT NULL,
    summary_jp   text NOT NULL,
    content      text NOT NULL,
    content_en   text NOT NULL,
    content_jp   text NOT NULL,
    category     text NOT NULL,
    image        text NOT NULL,
    published_at date NOT NULL,
    created_at   timestamptz NOT NULL DEFAULT now(),
    updated_at   timestamptz NOT NULL DEFAULT now()
  )`,
  `ALTER TABLE news ADD COLUMN IF NOT EXISTS extra jsonb`,
  `CREATE INDEX IF NOT EXISTS news_published_at_idx ON news (published_at DESC)`,
  `CREATE TABLE IF NOT EXISTS admin_users (
    email      text PRIMARY KEY,
    added_by   text,
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
];

let schemaReady: Promise<void> | null = null;

export function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = (async () => {
      const db = sql();
      for (const statement of SCHEMA) await db.query(statement);
    })().catch((err) => {
      schemaReady = null; // retry on the next call
      throw err;
    });
  }
  return schemaReady;
}
