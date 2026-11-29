import { listNews } from "./news.service";
import { listProducts } from "./product.service";
import { CATEGORY_NAMES, DEFAULT_WARRANTY_MONTHS, NEWS_CATEGORY_NAMES, SUBJECT_NAMES } from "./labels";
import type { AdminNews, AdminProduct, Device, NewsArticle } from "@/lib/types";

/**
 * Public-site content service: reads products and news from the same database
 * as the admin panel (via product.service / news.service) and maps them to the
 * Device / NewsArticle shapes the client UI uses. The static data in /data is
 * only the seed (db/seed-devices.mjs, db/seed-news.mjs).
 */

export function productToDevice(p: AdminProduct): Device {
  const description = { mn: p.description, en: p.description_en, ja: p.description_jp };
  const x = p.extra ?? {};
  return {
    id: p.id,
    slug: p.slug,
    name: { mn: p.name, en: p.name_en, ja: p.name_jp },
    modelNumber: x.modelNumber ?? "",
    shortDescription: x.shortDescription ?? description,
    fullDescription: description,
    category: p.category,
    categoryName: CATEGORY_NAMES[p.category],
    subject: p.subject,
    subjectName: SUBJECT_NAMES[p.subject],
    featured: x.featured ?? true,
    // The first image is the admin-editable one; extras come from the import.
    images: [p.image, ...(x.images?.slice(1) ?? [])],
    specs: x.specs ?? [],
    features: x.features ?? [],
    warrantyMonths: x.warrantyMonths ?? DEFAULT_WARRANTY_MONTHS,
    pdfManualUrl: p.manualPdf,
    videoUrl: p.videoUrl,
    tags: x.tags ?? [],
  };
}

function readTime(text: string, perMinute: number) {
  return Math.max(1, Math.round(text.length / perMinute));
}

export function adminNewsToArticle(n: AdminNews): NewsArticle {
  const x = n.extra ?? {};
  return {
    id: n.id,
    slug: n.slug,
    title: { mn: n.title, en: n.title_en, ja: n.title_jp },
    excerpt: { mn: n.summary, en: n.summary_en, ja: n.summary_jp },
    body: x.body ?? {
      lead: { mn: n.summary, en: n.summary_en, ja: n.summary_jp },
      sections: [
        {
          heading: { mn: "", en: "", ja: "" },
          paragraphs: [{ mn: n.content, en: n.content_en, ja: n.content_jp }],
        },
      ],
    },
    coverImage: n.image,
    category: n.category,
    categoryName: NEWS_CATEGORY_NAMES[n.category],
    publishedAt: n.publishedAt,
    author: x.author ?? {
      name: { en: "CreatiVision", mn: "CreatiVision", ja: "CreatiVision" },
      role: { en: "Newsroom", mn: "Мэдээний алба", ja: "ニュース編集部" },
      avatar: "/logo.png",
    },
    readTime: x.readTime ?? {
      en: `${readTime(n.content_en, 1000)} min read`,
      mn: `${readTime(n.content, 1000)} мин унших`,
      ja: `${readTime(n.content_jp, 500)}分で読めます`,
    },
    tags: x.tags ?? [],
  };
}

/** A database failure must not crash the public site: log it and render empty lists. */
async function safe<T>(label: string, load: () => Promise<T[]>): Promise<T[]> {
  try {
    return await load();
  } catch (err) {
    console.error(`[content] Failed to load ${label} from the database:`, err);
    return [];
  }
}

export async function getAllDevices(): Promise<Device[]> {
  const products = await safe("products", listProducts);
  return products.map(productToDevice);
}

export async function getAllNews(): Promise<NewsArticle[]> {
  const items = await safe("news", listNews);
  return items
    .slice()
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map(adminNewsToArticle);
}

