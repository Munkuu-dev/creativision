import type { Metadata } from "next";
import { getAllNews } from "@/lib/services/content.service";
import NewsDetail from "./NewsDetail";

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = (await getAllNews()).find((i) => i.slug === slug);
  if (!item) return {};

  const title = item.title.mn || item.title.en;
  const bodyText = item.body.sections
    .flatMap((s) => s.paragraphs.map((p) => p.mn || p.en))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
  const description =
    (item.excerpt.mn || item.excerpt.en || item.body.lead.mn || bodyText || title).slice(0, 200);
  const images = [{ url: item.coverImage, width: 1200, height: 630 }].filter((i) => i.url);

  return {
    title: `${title} | CreatiVision`,
    description,
    alternates: { canonical: `/news/${slug}` },
    openGraph: {
      title,
      description,
      images,
      url: `/news/${slug}`,
      type: "article",
      siteName: "CreatiVision",
      locale: "mn_MN",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default function Page() {
  return <NewsDetail />;
}
