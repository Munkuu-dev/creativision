"use client";

import React, { useState, useMemo } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { NewsCard } from "@/components/news/NewsCard";
import { SearchIcon } from "@/components/ui/Icons";
import newsData from "@/data/news.json";
import { NewsArticle } from "@/lib/types";

export default function NewsListPage() {
  const { t, getLocalized } = useLanguage();

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);

  const categories = [
    { id: "all", label: t("news.allNews") },
    { id: "education", label: "Education & STEM / Сургалт" },
    { id: "product", label: "Product Launches / Шинэ бүтээгдэхүүн" },
    { id: "event", label: "Events & Workshops / Чуулган" },
    { id: "research", label: "Quality & Standards / Чанар" },
  ];

  const filteredNews = useMemo(() => {
    return (newsData as NewsArticle[]).filter((article) => {
      if (selectedCategory !== "all" && article.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const title = getLocalized(article.title).toLowerCase();
        const excerpt = getLocalized(article.excerpt).toLowerCase();
        return title.includes(q) || excerpt.includes(q);
      }
      return true;
    });
  }, [selectedCategory, searchQuery, getLocalized]);

  const displayedArticles = filteredNews.slice(0, visibleCount);
  const hasMore = visibleCount < filteredNews.length;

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

        {/* Filter & Search Bar */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs mb-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search news, articles, and workshops..."
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <SearchIcon size={18} className="absolute left-3.5 top-3 text-slate-600" />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setVisibleCount(6);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-sky-600 text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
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
