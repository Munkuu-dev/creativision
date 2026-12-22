"use server";

export type QuoteState = { ok: true } | { ok: false; error: string };

export interface QuoteInput {
  name: string;
  organization: string;
  email: string;
  phone: string;
  message: string;
  products: { name: string; modelNumber: string; quantity?: number }[];
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);

/** Validates a quote request and appends it as a row to the Google Sheet (via an Apps Script web app). */
export async function submitQuote(input: QuoteInput): Promise<QuoteState> {
  const url = process.env.SHEET || process.env.GOOGLE_SHEET_WEBHOOK_URL;
  const secret = process.env.SECRET || process.env.GOOGLE_SHEET_SECRET || "";
  if (!url) return { ok: false, error: "Quote form is not configured (SHEET)." };

  const name = clip(input.name, 200);
  const email = clip(input.email, 200);
  const phone = clip(input.phone, 50);
  const products = (Array.isArray(input.products) ? input.products : [])
    .slice(0, 100)
    .map((p) => ({
      name: clip(p?.name, 300),
      modelNumber: clip(p?.modelNumber, 100),
      quantity: Math.max(1, Math.min(999, Math.floor(Number(p?.quantity)) || 1)),
    }))
    .filter((p) => p.name);

  if (!name || !EMAIL_RE.test(email) || phone.replace(/\D/g, "").length < 6) {
    return { ok: false, error: "Invalid name, email or phone." };
  }
  if (products.length === 0) return { ok: false, error: "Select at least one product." };

  try {
    const res = await fetch(url, {
      method: "POST",
      // Apps Script web apps answer with a redirect; fetch follows it by default.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        secret,
        name,
        organization: clip(input.organization, 200),
        email,
        phone,
        message: clip(input.message, 2000),
        products: products
          .map((p) => `${p.modelNumber ? `${p.name} (${p.modelNumber})` : p.name} × ${p.quantity}`)
          .join("\n"),
        // Total units across all products
        count: products.reduce((sum, p) => sum + p.quantity, 0),
      }),
      cache: "no-store",
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) return { ok: false, error: "Could not save your request. Please try again." };
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not reach the server. Please try again." };
  }
}
