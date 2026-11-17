"use client";

import React from "react";
import Link from "next/link";
import { InstructionManual } from "@/lib/types";
import { useLanguage } from "@/context/LanguageContext";
import { FileTextIcon, DownloadIcon, ArrowRightIcon, PlayIcon } from "@/components/ui/Icons";

export function InstructionCard({ manual }: { manual: InstructionManual }) {
  const { t, getLocalized } = useLanguage();

  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl hover:border-teal-300 transition-all duration-300 group">
      {/* Top Meta info */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-teal-50 text-teal-700 border border-teal-200">
          {manual.category}
        </span>
        <span className="text-[11px] font-mono text-slate-600 font-medium">
          {manual.version} • {manual.fileSize}
        </span>
      </div>

      {/* Manual Title */}
      <Link href={`/instructions/${manual.slug}`} className="flex-1">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-teal-600 transition-colors line-clamp-2">
          {getLocalized(manual.title)}
        </h3>
      </Link>

      {/* Associated Device */}
      <div className="mt-3 flex items-center gap-2 text-xs text-slate-600">
        <span className="text-slate-600">{t("instructions.relatedDevice")}:</span>
        <Link
          href={`/devices/${manual.deviceSlug}`}
          className="font-medium text-sky-600 hover:underline truncate"
        >
          {getLocalized(manual.deviceName)}
        </Link>
      </div>

      {/* Languages Supported */}
      <div className="mt-3 flex items-center gap-1.5">
        <span className="text-[11px] text-slate-600">{t("instructions.languages")}:</span>
        <div className="flex items-center gap-1">
          {manual.supportedLanguages.map((lang, idx) => (
            <span
              key={idx}
              className="px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-semibold text-slate-700"
            >
              {lang}
            </span>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
        <Link
          href={`/instructions/${manual.slug}`}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-sm transition-colors"
        >
          <FileTextIcon size={14} />
          <span>{t("instructions.openPdf")}</span>
        </Link>

        {manual.videoEmbedUrl && (
          <Link
            href={`/instructions/${manual.slug}#video`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-teal-600 transition-colors"
          >
            <PlayIcon size={13} className="text-rose-500" />
            <span>Video</span>
          </Link>
        )}
      </div>
    </div>
  );
}
