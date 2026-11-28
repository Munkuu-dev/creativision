"use client";

import React, { createContext, useContext } from "react";
import type { Device, NewsArticle } from "@/lib/types";

interface ContentContextType {
  devices: Device[];
  news: NewsArticle[];
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

/** Provides seed + admin-created devices and news to client components. */
export function ContentProvider({
  devices,
  news,
  children,
}: ContentContextType & { children: React.ReactNode }) {
  return <ContentContext.Provider value={{ devices, news }}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error("useContent must be used within a ContentProvider");
  }
  return context;
}
