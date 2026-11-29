"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useContent } from "@/context/ContentContext";
import { NewsCard } from "@/components/news/NewsCard";

export default function NewsListPage() {
  const { t } = useLanguage();
  const { news: newsData } = useContent();

  const [visibleCount, setVisibleCount] = useState(6);

  const displayedArticles = newsData.slice(0, visibleCount);
  const hasMore = visibleCount < newsData.length;

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-600 block mb-1">
            Laboratory News & Press Releases
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t("news.title")}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            {t("news.subtitle")}
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedArticles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>

        {/* Load More */}
        {hasMore && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="px-6 py-3 rounded-2xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs sm:text-sm font-bold shadow-xs hover:shadow-md transition-all active:scale-95"
            >
              Load More Articles
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
