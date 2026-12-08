import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";
import { getAllDevices, getAllNews } from "@/lib/services/content.service";

// Admin saves revalidate immediately; this also picks up edits made directly in the database.
export const revalidate = 300;

// Absolute base for og:image links. Set SITE_URL to the public domain in production.
const siteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "CreatiVision | Educational & Laboratory Instruments",
  description:
    "Leading provider of high-precision laboratory and STEM educational equipment, instruction videos, and scientific equipment news across Mongolia and Asia.",
  keywords: [
    "laboratory equipment",
    "educational tools",
    "STEM education",
    "physics lab",
    "chemistry lab",
    "biology lab",
    "microscopes",
    "spectrophotometer",
    "air track",
    "Mongolia lab instruments",
  ],
  openGraph: {
    title: "CreatiVision | Educational & Laboratory Instruments",
    description:
      "Modern educational and research laboratory equipment, manuals with in-page PDF viewer, and scientific news.",
    type: "website",
    locale: "en_US",
    siteName: "CreatiVision",
    images: ["/images/team-startup-2023.jpg"],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Seed data from /data merged with content created in the admin panel.
  const [devices, news] = await Promise.all([getAllDevices(), getAllNews()]);

  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col font-sans bg-slate-50 text-slate-900 antialiased selection:bg-sky-500 selection:text-white">
        <AppShell devices={devices} news={news}>
          {children}
        </AppShell>
      </body>
    </html>
  );
}
