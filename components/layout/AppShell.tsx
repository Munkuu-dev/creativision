"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { LanguageProvider } from "@/context/LanguageContext";
import { ContentProvider } from "@/context/ContentContext";
import { CartProvider } from "@/context/CartContext";
import { AddedToCartModal } from "@/components/cart/AddedToCartModal";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import type { Device, NewsArticle } from "@/lib/types";

export function AppShell({
  children,
  devices,
  news,
}: {
  children: React.ReactNode;
  devices: Device[];
  news: NewsArticle[];
}) {
  const pathname = usePathname();
  const isAdmin = pathname === "/admin" || pathname?.startsWith("/admin/");

  return (
    <LanguageProvider>
      <ContentProvider devices={devices} news={news}>
        {isAdmin ? (
          children
        ) : (
          <CartProvider>
            <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <AddedToCartModal />
          </CartProvider>
        )}
      </ContentProvider>
    </LanguageProvider>
  );
}
