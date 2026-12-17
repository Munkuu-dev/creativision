import type { Metadata } from "next";
import { ogImage } from "@/lib/og-image";
import { getAllDevices } from "@/lib/services/content.service";
import DeviceDetail from "./DeviceDetail";

export async function generateMetadata({ params }: PageProps<"/devices/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = (await getAllDevices()).find((i) => i.slug === slug);
  if (!item) return {};

  const title = item.name.mn || item.name.en;
  const description = (item.shortDescription.mn || item.shortDescription.en || title).slice(0, 200);
  const images = ogImage(item.images[0]);

  return {
    title: `${title} | CreatiVision`,
    description,
    alternates: { canonical: `/devices/${slug}` },
    openGraph: {
      title,
      description,
      images,
      url: `/devices/${slug}`,
      type: "website",
      siteName: "CreatiVision",
      locale: "mn_MN",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default function Page() {
  return <DeviceDetail />;
}
