import { ensureSchema, sql } from "@/lib/db";

/** Helpers shared by the data services (product / news). Server-only. */

export type Row = Record<string, unknown>;

export const iso = (v: unknown) => new Date(v as string).toISOString();
export const optional = (v: unknown) => (v == null || v === "" ? undefined : String(v));

export async function db() {
  await ensureSchema();
  return sql();
}

export const isUuid = (id: string) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
