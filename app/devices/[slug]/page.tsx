import type { Metadata } from "next";
import { getAllDevices } from "@/lib/services/content.service";
import DeviceDetail from "./DeviceDetail";

export async function generateMetadata({ params }: PageProps<"/devices/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = (await getAllDevices()).find((i) => i.slug === slug);
  if (!item) return {};

  const title = item.name.mn || item.name.en;
  const description = (item.shortDescription.mn || item.shortDescription.en).slice(0, 200);
  const images = [item.images[0]].filter(Boolean);

  return {
    title: `${title} | CreatiVision`,
    description,
    openGraph: { title, description, images, type: "website", siteName: "CreatiVision", locale: "mn_MN" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default function Page() {
  return <DeviceDetail />;
}
