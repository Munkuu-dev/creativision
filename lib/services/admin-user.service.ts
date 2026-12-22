import { db, iso } from "./_shared";

/**
 * Emails allowed to sign in to the admin panel (all with the shared ADMIN_PASSWORD).
 * Managed on /admin/admins. Emails in the ADMIN_EMAILS env variable (comma-separated)
 * are always allowed and cannot be removed from the panel, so access can be recovered.
 */

export interface AdminUser {
  email: string;
  addedBy?: string;
  createdAt?: string;
  /** Comes from ADMIN_EMAILS, not the database. */
  fromEnv?: boolean;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(input: string): string {
  return input.trim().toLowerCase();
}

export function isValidEmail(email: string): boolean {
  return email.length <= 254 && EMAIL_RE.test(email);
}

/** Always allowed, in addition to ADMIN_EMAILS; cannot be removed from the panel. */
const BUILT_IN_ADMIN_EMAILS = ["munkunu.dev@gmail.com"];

export function envAdminEmails(): string[] {
  const fromEnv = (process.env.ADMIN_EMAILS ?? "").split(",");
  return [...new Set([...BUILT_IN_ADMIN_EMAILS, ...fromEnv].map(normalizeEmail).filter(isValidEmail))];
}

export async function listAdminUsers(): Promise<AdminUser[]> {
  const q = await db();
  const rows = await q`SELECT email, added_by, created_at FROM admin_users ORDER BY created_at`;
  const env = envAdminEmails();
  return [
    ...env.map((email) => ({ email, fromEnv: true })),
    ...rows
      .filter((r) => !env.includes(String(r.email)))
      .map((r) => ({
        email: String(r.email),
        addedBy: r.added_by ? String(r.added_by) : undefined,
        createdAt: iso(r.created_at),
      })),
  ];
}

export async function isAllowedAdminEmail(email: string): Promise<boolean> {
  const e = normalizeEmail(email);
  if (!isValidEmail(e)) return false;
  if (envAdminEmails().includes(e)) return true;
  const q = await db();
  const rows = await q`SELECT 1 FROM admin_users WHERE email = ${e}`;
  return rows.length > 0;
}

export async function addAdminUser(email: string, addedBy: string): Promise<void> {
  const q = await db();
  await q`INSERT INTO admin_users (email, added_by) VALUES (${normalizeEmail(email)}, ${addedBy})
          ON CONFLICT (email) DO NOTHING`;
}

export async function removeAdminUser(email: string): Promise<void> {
  const q = await db();
  await q`DELETE FROM admin_users WHERE email = ${normalizeEmail(email)}`;
}
