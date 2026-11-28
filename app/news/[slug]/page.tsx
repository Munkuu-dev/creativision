"use client";

import React from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { useContent } from "@/context/ContentContext";
import { ShareButtons } from "@/components/news/ShareButtons";
import { NewsCard } from "@/components/news/NewsCard";
import { ClockIcon, ChevronLeftIcon, ArrowRightIcon } from "@/components/ui/Icons";

export default function NewsDetailPage() {
  const { slug } = useParams() as { slug: string };
  const { t, getLocalized } = useLanguage();
  const { news: newsData } = useContent();

  const allNews = newsData;
  const currentIndex = allNews.findIndex((n) => n.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const article = allNews[currentIndex];
  const prevArticle = currentIndex > 0 ? allNews[currentIndex - 1] : null;
  const nextArticle = currentIndex < allNews.length - 1 ? allNews[currentIndex + 1] : null;
  const relatedArticles = allNews.filter((n) => n.slug !== article.slug).slice(0, 3);

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/news"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 mb-6 transition-colors"
        >
          <ChevronLeftIcon size={16} />
          <span>{t("news.backToNews")}</span>
        </Link>

        {/* Article Header */}
        <header className="space-y-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-50 text-sky-700 border border-sky-200">
              {getLocalized(article.categoryName)}
            </span>
            <span className="text-xs text-slate-500">
              {t("news.publishedOn")} {article.publishedAt}
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <ClockIcon size={13} />
              <span>{getLocalized(article.readTime)}</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {getLocalized(article.title)}
          </h1>

          {/* Author Byline */}
          <div className="flex items-center gap-3 pt-2">
            <img
              src={article.author.avatar}
              alt={getLocalized(article.author.name)}
              className="w-10 h-10 rounded-full object-cover border border-slate-200"
            />
            <div>
              <div className="text-sm font-bold text-slate-900">
                {getLocalized(article.author.name)}
              </div>
              <div className="text-xs text-slate-500">
                {getLocalized(article.author.role)}
              </div>
            </div>
          </div>
        </header>

        {/* Large Cover Image */}
        <div className="relative aspect-16/9 rounded-3xl overflow-hidden bg-slate-100 shadow-md mb-10 border border-slate-200">
          <img
            src={article.coverImage}
            alt={getLocalized(article.title)}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Rich-Text Content Body */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-8 mb-12">
          {/* Lead Paragraph */}
          <p className="text-base sm:text-lg font-medium text-slate-800 leading-relaxed border-l-4 border-sky-500 pl-4">
            {getLocalized(article.body.lead)}
          </p>

          {/* Content Sections */}
          {article.body.sections.map((section, sIdx) => (
            <div key={sIdx} className="space-y-4">
              {getLocalized(section.heading) && (
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  {getLocalized(section.heading)}
                </h2>
              )}

              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-sm sm:text-base text-slate-700 leading-relaxed text-justify whitespace-pre-line">
                  {getLocalized(p)}
                </p>
              ))}

              {section.quote && (
                <blockquote className="my-6 p-5 rounded-2xl bg-sky-50 border border-sky-100 text-sky-900 font-semibold text-sm sm:text-base italic leading-relaxed">
                  {getLocalized(section.quote)}
                </blockquote>
              )}
            </div>
          ))}

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-1.5 pt-4">
            {article.tags.map((tag, tIdx) => (
              <span
                key={tIdx}
                className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Social Share Buttons */}
          <ShareButtons title={getLocalized(article.title)} />
        </div>

        {/* Previous / Next Article Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
          {prevArticle ? (
            <Link
              href={`/news/${prevArticle.slug}`}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-sky-300 transition-all group"
            >
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">
                ← Previous Article
              </span>
              <span className="text-sm font-bold text-slate-900 group-hover:text-sky-600 line-clamp-1">
                {getLocalized(prevArticle.title)}
              </span>
            </Link>
          ) : <div />}

          {nextArticle ? (
            <Link
              href={`/news/${nextArticle.slug}`}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-sky-300 transition-all group text-right"
            >
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">
                Next Article →
              </span>
              <span className="text-sm font-bold text-slate-900 group-hover:text-sky-600 line-clamp-1">
                {getLocalized(nextArticle.title)}
              </span>
            </Link>
          ) : <div />}
        </div>

        {/* Related News Section */}
        {relatedArticles.length > 0 && (
          <div className="pt-10 border-t border-slate-200">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">
              {t("news.relatedNews")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <NewsCard key={rel.id} article={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
