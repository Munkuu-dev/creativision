import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";

export const metadata: Metadata = {
  title: "creatiVision | Educational & Laboratory Instruments",
  description:
    "Leading provider of high-precision laboratory and STEM educational equipment, instruction manuals with PDF viewing, and scientific equipment news across Mongolia and Asia.",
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
    title: "creatiVision | Educational & Laboratory Instruments",
    description:
      "Modern educational and research laboratory equipment, manuals with in-page PDF viewer, and scientific news.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col font-sans bg-slate-50 text-slate-900 antialiased selection:bg-sky-500 selection:text-white">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
