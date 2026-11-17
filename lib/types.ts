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
  category: "education" | "laboratory" | "analytical" | "optics";
  categoryName: LocalizedString;
  subject: "physics" | "chemistry" | "biology" | "stem";
  subjectName: LocalizedString;
  featured: boolean;
  images: string[];
  specs: SpecificationItem[];
  features: LocalizedString[];
  instructionSlug?: string;
  manualFileSize?: string;
  pdfManualUrl?: string;
  tags: string[];
}

export interface InstructionStep {
  stepNumber: number;
  title: LocalizedString;
  description: LocalizedString;
  tip?: LocalizedString;
}

export interface InstructionManual {
  id: string;
  slug: string;
  title: LocalizedString;
  deviceSlug: string;
  deviceName: LocalizedString;
  category: string;
  subject: string;
  fileSize: string;
  version: string;
  updatedAt: string;
  supportedLanguages: ("EN" | "МОН" | "日本語")[];
  totalPages: number;
  pdfUrl: string;
  videoEmbedUrl?: string;
  videoTitle?: LocalizedString;
  overview: LocalizedString;
  safetyAdvisories: LocalizedString[];
  steps: InstructionStep[];
  troubleshooting: { issue: LocalizedString; solution: LocalizedString }[];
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
