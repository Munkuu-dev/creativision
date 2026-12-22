import crypto from "crypto";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isAllowedAdminEmail } from "@/lib/services/admin-user.service";

/**
 * Admin authentication: an allowed email (see admin-user.service) plus the shared password.
 *
 * Set ADMIN_PASSWORD (required) and optionally ADMIN_SECRET and ADMIN_EMAILS in .env.local.
 * A successful login sets an httpOnly cookie holding `admin.<email>.<expiry>.<hmac>`.
 * Each request re-checks that the email is still allowed, so removing it ends its session.
 */

const COOKIE_NAME = "admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

function getSecret(): string | null {
  const secret = process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD;
  return secret ? secret : null;
}

export function isAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD);
}

function sign(payload: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(payload).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && crypto.timingSafeEqual(ab, bb);
}

export function checkPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  // Compare digests so lengths always match.
  const a = crypto.createHash("sha256").update(input).digest("hex");
  const b = crypto.createHash("sha256").update(expected).digest("hex");
  return safeEqual(a, b);
}

export async function createSession(email: string): Promise<void> {
  const secret = getSecret();
  if (!secret) throw new Error("ADMIN_PASSWORD is not configured");
  const expires = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = `admin.${Buffer.from(email).toString("base64url")}.${expires}`;
  const store = await cookies();
  store.set(COOKIE_NAME, `${payload}.${sign(payload, secret)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function destroySession(): Promise<void> {
  (await cookies()).delete(COOKIE_NAME);
}

/** The signed-in admin's email, or null. Cached per request (layout and page both call it). */
export const getAdminEmail = cache(async (): Promise<string | null> => {
  // Read cookies first, unconditionally: this marks every admin route as
  // request-time (dynamic) so it is never prerendered at build time.
  const value = (await cookies()).get(COOKIE_NAME)?.value;
  const secret = getSecret();
  if (!secret || !value) return null;

  const lastDot = value.lastIndexOf(".");
  if (lastDot === -1) return null;
  const payload = value.slice(0, lastDot);
  const signature = value.slice(lastDot + 1);
  if (!safeEqual(signature, sign(payload, secret))) return null;

  const [kind, encodedEmail, expiresText] = payload.split(".");
  const expires = Number(expiresText);
  if (kind !== "admin" || !encodedEmail || !Number.isFinite(expires) || expires <= Date.now() / 1000) return null;

  const email = Buffer.from(encodedEmail, "base64url").toString();
  try {
    return (await isAllowedAdminEmail(email)) ? email : null;
  } catch (err) {
    console.error("[admin] Could not check the admin email list:", err);
    return null;
  }
});

export async function isAdmin(): Promise<boolean> {
  return (await getAdminEmail()) !== null;
}

/** Use at the top of every admin page and Server Action. Returns the signed-in email. */
export async function requireAdmin(): Promise<string> {
  const email = await getAdminEmail();
  if (!email) redirect("/admin/login");
  return email;
}
