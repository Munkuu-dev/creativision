"use server";

import crypto from "crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { checkPassword, createSession, destroySession, isAdminConfigured, requireAdmin } from "@/lib/admin/auth";
import { getNews, removeNews, upsertNews } from "@/lib/services/news.service";
import { getProduct, removeProduct, upsertProduct } from "@/lib/services/product.service";
import {
  IMAGE_TYPES,
  MAX_IMAGE_BYTES,
  MAX_PDF_BYTES,
  PDF_TYPES,
  deleteUpload,
  saveUpload,
} from "@/lib/services/upload.service";
import { MAX_WARRANTY_MONTHS, NEWS_CATEGORIES, PRODUCT_CATEGORIES } from "@/lib/services/labels";
import { extractYouTubeId } from "@/lib/youtube";
import type { AdminNews, AdminProduct, SpecificationItem } from "@/lib/types";

export type FormState = { error?: string } | undefined;

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!isAdminConfigured()) {
    return { error: "Admin is not configured. Set ADMIN_PASSWORD in .env.local and restart the server." };
  }
  const password = String(formData.get("password") ?? "");
  if (!checkPassword(password)) return { error: "Incorrect password." };
  await createSession();
  redirect("/admin");
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect("/admin/login");
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function text(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

function file(formData: FormData, key: string): File | null {
  const value = formData.get(key);
  return value instanceof File && value.size > 0 ? value : null;
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function makeSlug(base: string, fallback: string): string {
  return `${slugify(base) || fallback}-${crypto.randomBytes(3).toString("hex")}`;
}

function refreshSite() {
  // Public pages read content through the root layout.
  revalidatePath("/", "layout");
}

function checkFile(f: File, allowed: Record<string, string>, max: number, label: string): string | null {
  if (!allowed[f.type]) return `${label}: unsupported file type.`;
  if (f.size > max) return `${label}: file is larger than ${Math.round(max / 1024 / 1024)} MB.`;
  return null;
}

// ---------------------------------------------------------------------------
// Products
// ---------------------------------------------------------------------------

/**
 * Reads the repeated spec_* inputs. Fully empty rows are skipped. Mongolian is
 * required; blank English / Japanese text falls back to another language on the site.
 */
function readSpecs(formData: FormData): SpecificationItem[] | { error: string } {
  const column = (name: string) => formData.getAll(name).map((v) => String(v).trim());
  const keys = { mn: column("spec_key"), en: column("spec_key_en"), ja: column("spec_key_jp") };
  const values = { mn: column("spec_value"), en: column("spec_value_en"), ja: column("spec_value_jp") };

  const specs: SpecificationItem[] = [];
  for (let i = 0; i < keys.mn.length; i++) {
    const at = (c: typeof keys) => ({ mn: c.mn[i] ?? "", en: c.en[i] ?? "", ja: c.ja[i] ?? "" });
    const item = { key: at(keys), value: at(values) };
    if (![...Object.values(item.key), ...Object.values(item.value)].some(Boolean)) continue;
    if (!item.key.mn || !item.value.mn) {
      return { error: `Specification ${i + 1}: the Mongolian name and value are required.` };
    }
    specs.push(item);
  }
  return specs;
}

export async function saveProduct(formData: FormData): Promise<FormState> {
  await requireAdmin();

  const id = text(formData, "id");
  const existing = id ? await getProduct(id) : undefined;
  if (id && !existing) return { error: "Product not found." };

  const fields = {
    name: text(formData, "name"),
    name_en: text(formData, "name_en"),
    name_jp: text(formData, "name_jp"),
    description: text(formData, "description"),
    description_en: text(formData, "description_en"),
    description_jp: text(formData, "description_jp"),
  };
  if (!fields.name || !fields.name_en || !fields.name_jp) {
    return { error: "Product name is required in all three languages." };
  }
  if (!fields.description || !fields.description_en || !fields.description_jp) {
    return { error: "Description is required in all three languages." };
  }

  const category = text(formData, "category") as AdminProduct["category"];
  if (!PRODUCT_CATEGORIES.includes(category)) return { error: "Choose a valid category." };

  const videoUrl = text(formData, "videoUrl");
  if (videoUrl && !extractYouTubeId(videoUrl)) {
    return { error: "Video URL must be a YouTube link (e.g. https://www.youtube.com/watch?v=…)." };
  }

  const warrantyText = text(formData, "warrantyMonths");
  const warrantyMonths = Number(warrantyText);
  if (!/^\d+$/.test(warrantyText) || warrantyMonths > MAX_WARRANTY_MONTHS) {
    return { error: `Warranty must be a whole number of months from 0 to ${MAX_WARRANTY_MONTHS}.` };
  }

  const specs = readSpecs(formData);
  if ("error" in specs) return specs;

  const image = file(formData, "image");
  const manual = file(formData, "manualPdf");
  const removeManual = formData.get("removeManual") === "on";

  if (!image && !existing) return { error: "Product image is required." };
  const fileError =
    (image && checkFile(image, IMAGE_TYPES, MAX_IMAGE_BYTES, "Image")) ||
    (manual && checkFile(manual, PDF_TYPES, MAX_PDF_BYTES, "Manual")) ||
    null;
  if (fileError) return { error: fileError };

  const imageUrl = image ? await saveUpload(image, IMAGE_TYPES) : existing!.image;
  let manualUrl = existing?.manualPdf;
  if (manual) manualUrl = await saveUpload(manual, PDF_TYPES);
  else if (removeManual) manualUrl = undefined;

  const now = new Date().toISOString();
  const product: AdminProduct = {
    id: existing?.id ?? crypto.randomUUID(),
    slug: existing?.slug ?? makeSlug(fields.name_en, "product"),
    ...fields,
    category,
    // Not editable in the admin: keep the stored value, default for new products.
    subject: existing?.subject ?? "stem",
    image: imageUrl,
    manualPdf: manualUrl,
    videoUrl: videoUrl || undefined,
    extra: { ...existing?.extra, warrantyMonths, specs },
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
  await upsertProduct(product);

  // Clean up files that were replaced.
  if (existing && existing.image !== product.image) await deleteUpload(existing.image);
  if (existing?.manualPdf && existing.manualPdf !== product.manualPdf) await deleteUpload(existing.manualPdf);

  refreshSite();
  redirect("/admin/products");
}

export async function deleteProduct(formData: FormData): Promise<void> {
  await requireAdmin();
  const removed = await removeProduct(text(formData, "id"));
  if (removed) {
    await deleteUpload(removed.image);
    await deleteUpload(removed.manualPdf);
  }
  refreshSite();
  redirect("/admin/products");
}

// ---------------------------------------------------------------------------
// News
// ---------------------------------------------------------------------------

/**
 * Imported articles keep their structured body in `extra`. Once the admin edits the
 * text, the structured body would be stale, so it is dropped and the text is used.
 */
function keepExtra(existing: AdminNews | undefined, f: { content: string; content_en: string; content_jp: string }) {
  const extra = existing?.extra;
  if (!extra) return undefined;
  const same = f.content === existing.content && f.content_en === existing.content_en && f.content_jp === existing.content_jp;
  if (same) return extra;
  return { author: extra.author, tags: extra.tags };
}

export async function saveNews(formData: FormData): Promise<FormState> {
  await requireAdmin();

  const id = text(formData, "id");
  const existing = id ? await getNews(id) : undefined;
  if (id && !existing) return { error: "News article not found." };

  const fields = {
    title: text(formData, "title"),
    title_en: text(formData, "title_en"),
    title_jp: text(formData, "title_jp"),
    summary: text(formData, "summary"),
    summary_en: text(formData, "summary_en"),
    summary_jp: text(formData, "summary_jp"),
    content: text(formData, "content"),
    content_en: text(formData, "content_en"),
    content_jp: text(formData, "content_jp"),
  };
  for (const [key, value] of Object.entries(fields)) {
    if (!value) {
      const label = key.split("_")[0];
      return { error: `The ${label} is required in all three languages.` };
    }
  }

  const category = text(formData, "category") as AdminNews["category"];
  if (!NEWS_CATEGORIES.includes(category)) return { error: "Choose a valid category." };

  const publishedAt = text(formData, "publishedAt");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(publishedAt)) return { error: "Choose a valid publish date." };

  const image = file(formData, "image");
  if (!image && !existing) return { error: "Cover image is required." };
  const fileError = image && checkFile(image, IMAGE_TYPES, MAX_IMAGE_BYTES, "Image");
  if (fileError) return { error: fileError };

  const imageUrl = image ? await saveUpload(image, IMAGE_TYPES) : existing!.image;

  const now = new Date().toISOString();
  const item: AdminNews = {
    id: existing?.id ?? crypto.randomUUID(),
    slug: existing?.slug ?? makeSlug(fields.title_en, "news"),
    ...fields,
    category,
    image: imageUrl,
    publishedAt,
    extra: keepExtra(existing, fields),
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
  await upsertNews(item);
  if (existing && existing.image !== item.image) await deleteUpload(existing.image);

  refreshSite();
  redirect("/admin/news");
}

export async function deleteNews(formData: FormData): Promise<void> {
  await requireAdmin();
  const removed = await removeNews(text(formData, "id"));
  if (removed) await deleteUpload(removed.image);
  refreshSite();
  redirect("/admin/news");
}
