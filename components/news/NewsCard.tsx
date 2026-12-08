"use client";

import React from "react";
import Link from "next/link";
import { NewsArticle } from "@/lib/types";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRightIcon, ClockIcon } from "@/components/ui/Icons";

export function NewsCard({ article }: { article: NewsArticle }) {
  const { t, getLocalized } = useLanguage();

  return (
    <article className="flex flex-col rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-sm hover:shadow-xl hover:border-sky-300 transition-all duration-300 group">
      {/* Cover Image */}
      <Link href={`/news/${article.slug}`} className="relative aspect-16/9 w-full overflow-hidden bg-slate-100 block">
        <img
          src={article.coverImage}
          alt={getLocalized(article.title)}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/95 text-slate-800 shadow-sm border border-slate-200 backdrop-blur-sm">
            {getLocalized(article.categoryName)}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center gap-3 text-xs text-slate-600 mb-3 font-medium">
          <time dateTime={article.publishedAt}>{article.publishedAt}</time>
          <span>•</span>
          <span className="flex items-center gap-1">
            <ClockIcon size={13} />
            <span>{getLocalized(article.readTime)}</span>
          </span>
        </div>

        <Link href={`/news/${article.slug}`}>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 line-clamp-2 group-hover:text-sky-600 transition-colors">
            {getLocalized(article.title)}
          </h3>
        </Link>

        <p className="mt-2.5 text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed flex-1">
          {getLocalized(article.excerpt)}
        </p>

        {/* Author & Read More Footer */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <img
              src={article.author.avatar}
              alt={getLocalized(article.author.name)}
              className="w-7 h-7 rounded-full object-cover border border-slate-200"
            />
            <div className="text-xs">
              <span className="font-semibold text-slate-800 block leading-none">
                {getLocalized(article.author.name)}
              </span>
            </div>
          </div>

          <Link
            href={`/news/${article.slug}`}
            className="ml-auto inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-sky-600 group-hover:text-sky-700 transition-colors"
          >
            <span>{t("news.readMore")}</span>
            <ArrowRightIcon size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
