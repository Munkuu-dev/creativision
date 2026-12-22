-- Schema for admin-managed content (Neon Postgres).
-- The app creates these tables automatically on first use (lib/db.ts, ensureSchema);
-- this file is for reference or for running manually in the Neon SQL editor.
-- Columns without a suffix (name, description, title, ...) hold the Mongolian text.

CREATE TABLE IF NOT EXISTS products (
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
);

ALTER TABLE products ADD COLUMN IF NOT EXISTS extra jsonb;

CREATE TABLE IF NOT EXISTS news (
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
);

CREATE INDEX IF NOT EXISTS news_published_at_idx ON news (published_at DESC);

ALTER TABLE news ADD COLUMN IF NOT EXISTS extra jsonb;

-- Emails allowed to sign in to the admin panel (shared ADMIN_PASSWORD).
CREATE TABLE IF NOT EXISTS admin_users (
  email      text PRIMARY KEY,
  added_by   text,
  created_at timestamptz NOT NULL DEFAULT now()
);
