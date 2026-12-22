export type Language = "en" | "mn" | "ja";

export interface LocalizedString {
  en: string;
  mn: string;
  ja: string;
}

export interface SpecificationItem {
  key: LocalizedString;
  value: LocalizedString;
}

export interface Device {
  id: string;
  slug: string;
  name: LocalizedString;
  modelNumber: string;
  shortDescription: LocalizedString;
  fullDescription: LocalizedString;
  category: "general" | "kenis";
  categoryName: LocalizedString;
  subject: "physics" | "chemistry" | "biology" | "stem";
  subjectName: LocalizedString;
  featured: boolean;
  images: string[];
  specs: SpecificationItem[];
  features: LocalizedString[];
  /** 0 hides the warranty line on the product page. */
  warrantyMonths: number;
  manualFileSize?: string;
  pdfManualUrl?: string;
  videoUrl?: string;
  tags: string[];
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: LocalizedString;
  excerpt: LocalizedString;
  body: {
    lead: LocalizedString;
    sections: {
      heading: LocalizedString;
      paragraphs: LocalizedString[];
      quote?: LocalizedString;
      keyTakeaways?: LocalizedString[];
    }[];
  };
  coverImage: string;
  category: "product" | "education" | "research" | "event";
  categoryName: LocalizedString;
  publishedAt: string;
  author: {
    name: LocalizedString;
    role: LocalizedString;
    avatar: string;
  };
  readTime: LocalizedString;
  tags: string[];
}

export interface TeamMember {
  id: string;
  name: LocalizedString;
  role: LocalizedString;
  bio: LocalizedString;
  image: string;
}

export interface Partner {
  id: string;
  name: string;
  type: LocalizedString;
  logo: string;
}

// ---------------------------------------------------------------------------
// Admin-managed content (stored server-side in /storage, see lib/services)
// "name" / "description" etc. without a suffix hold the Mongolian text.
// ---------------------------------------------------------------------------

/**
 * Rich catalogue data stored as JSON. The admin form edits `specs`, `features` and `warrantyMonths`;
 * the rest comes from the import of the original static devices.
 */
export interface ProductExtra {
  warrantyMonths?: number;
  modelNumber?: string;
  shortDescription?: LocalizedString;
  images?: string[];
  specs?: SpecificationItem[];
  features?: LocalizedString[];
  tags?: string[];
  featured?: boolean;
}

export interface AdminProduct {
  id: string;
  slug: string;
  name: string;
  name_en: string;
  name_jp: string;
  description: string;
  description_en: string;
  description_jp: string;
  category: Device["category"];
  subject: Device["subject"];
  image: string;
  manualPdf?: string;
  videoUrl?: string;
  extra?: ProductExtra;
  createdAt: string;
  updatedAt: string;
}

/** Rich article data that the admin form does not edit (imported from the original static news). */
export interface NewsExtra {
  body?: NewsArticle["body"];
  author?: NewsArticle["author"];
  readTime?: LocalizedString;
  tags?: string[];
}

export interface AdminNews {
  id: string;
  slug: string;
  title: string;
  title_en: string;
  title_jp: string;
  summary: string;
  summary_en: string;
  summary_jp: string;
  content: string;
  content_en: string;
  content_jp: string;
  category: NewsArticle["category"];
  image: string;
  publishedAt: string;
  extra?: NewsExtra;
  createdAt: string;
  updatedAt: string;
}
