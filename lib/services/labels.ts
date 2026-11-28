import type { Device, NewsArticle } from "@/lib/types";

/** Localised names for product / news categories and subjects (shared by admin and public site). */

export const CATEGORY_NAMES: Record<Device["category"], Device["categoryName"]> = {
  education: { en: "Education Tools", mn: "Сургалтын хэрэгсэл", ja: "教育機器" },
  laboratory: { en: "Laboratory Tools", mn: "Лабораторийн хэрэгсэл", ja: "実験器具" },
  analytical: { en: "Analytical Instruments", mn: "Аналитик багаж", ja: "分析機器" },
  optics: { en: "Optical & Microscopy", mn: "Оптик ба Микроскоп", ja: "光学・顕微鏡" },
};

export const SUBJECT_NAMES: Record<Device["subject"], Device["subjectName"]> = {
  physics: { en: "Physics", mn: "Физик", ja: "物理" },
  chemistry: { en: "Chemistry", mn: "Хими", ja: "化学" },
  biology: { en: "Biology", mn: "Биологи", ja: "生物" },
  stem: { en: "STEM / General", mn: "STEM / Ерөнхий", ja: "STEM / 一般" },
};

export const NEWS_CATEGORY_NAMES: Record<NewsArticle["category"], NewsArticle["categoryName"]> = {
  product: { en: "Product", mn: "Бүтээгдэхүүн", ja: "製品" },
  education: { en: "Education", mn: "Боловсрол", ja: "教育" },
  research: { en: "Research", mn: "Судалгаа", ja: "研究" },
  event: { en: "Event", mn: "Арга хэмжээ", ja: "イベント" },
};

export const PRODUCT_CATEGORIES = Object.keys(CATEGORY_NAMES) as Device["category"][];
export const PRODUCT_SUBJECTS = Object.keys(SUBJECT_NAMES) as Device["subject"][];
export const NEWS_CATEGORIES = Object.keys(NEWS_CATEGORY_NAMES) as NewsArticle["category"][];
