"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { FileTextIcon, ArrowRightIcon, DownloadIcon, CheckIcon } from "@/components/ui/Icons";
import instructionsData from "@/data/instructions.json";

export function InstructionsShortcut() {
  const { t, getLocalized } = useLanguage();

  return (
    <section className="py-20 bg-gradient-to-b from-teal-900 to-slate-900 text-white relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold border border-teal-500/30">
              <FileTextIcon size={14} />
              <span>Interactive Digital Documentation</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
              {t("home.instructionsTitle")}
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {t("home.instructionsSubtitle")}
            </p>

            <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
              <li className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-teal-400/20 text-teal-300 flex items-center justify-center shrink-0">
                  <CheckIcon size={13} />
                </div>
                <span>Embedded in-page PDF viewer with zoom & fullscreen</span>
              </li>
              <li className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-teal-400/20 text-teal-300 flex items-center justify-center shrink-0">
                  <CheckIcon size={13} />
                </div>
                <span>Step-by-step operating workflows and safety protocols</span>
              </li>
              <li className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-teal-400/20 text-teal-300 flex items-center justify-center shrink-0">
                  <CheckIcon size={13} />
                </div>
                <span>Bilingual Cyrillic Mongolian & English text versions</span>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                href="/instructions"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-teal-500/20 transition-all active:scale-95"
              >
                <span>{t("home.browseManuals")}</span>
                <ArrowRightIcon size={15} />
              </Link>
            </div>
          </div>

          {/* Right Manuals List / Preview Cards (6 cols) */}
          <div className="lg:col-span-6 space-y-3">
            {instructionsData.slice(0, 3).map((manual) => (
              <Link
                key={manual.id}
                href={`/instructions/${manual.slug}`}
                className="block p-4 sm:p-5 rounded-2xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-teal-500/50 shadow-md transition-all group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                      <FileTextIcon size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-teal-300 transition-colors line-clamp-1">
                        {getLocalized(manual.title)}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-1">
                        Device: {getLocalized(manual.deviceName)}
                      </p>
                      <div className="flex items-center gap-3 mt-2 text-[10px] text-teal-300 font-mono">
                        <span>PDF • {manual.fileSize}</span>
                        <span>•</span>
                        <span>{manual.totalPages} pages</span>
                        <span>•</span>
                        <span>{manual.version}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-slate-400 group-hover:text-teal-300 transition-colors shrink-0">
                    <ArrowRightIcon size={18} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
