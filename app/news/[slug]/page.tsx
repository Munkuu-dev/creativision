import type { Metadata } from "next";
import { getAllNews } from "@/lib/services/content.service";
import NewsDetail from "./NewsDetail";

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = (await getAllNews()).find((i) => i.slug === slug);
  if (!item) return {};

  const title = item.title.mn || item.title.en;
  const description = (item.excerpt.mn || item.excerpt.en).slice(0, 200);
  const images = [item.coverImage].filter(Boolean);

  return {
    title: `${title} | CreatiVision`,
    description,
    openGraph: { title, description, images, type: "article", siteName: "CreatiVision", locale: "mn_MN" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default function Page() {
  return <NewsDetail />;
}
