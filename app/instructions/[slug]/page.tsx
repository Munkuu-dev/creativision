"use client";

import React from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { PdfViewer } from "@/components/instructions/PdfViewer";
import { VideoEmbed } from "@/components/instructions/VideoEmbed";
import {
  FileTextIcon,
  DownloadIcon,
  ChevronLeftIcon,
  AlertCircleIcon,
  CheckIcon,
  MicroscopeIcon,
  ArrowRightIcon,
} from "@/components/ui/Icons";
import instructionsData from "@/data/instructions.json";
import { useContent } from "@/context/ContentContext";
import { InstructionManual } from "@/lib/types";

export default function InstructionDetailPage() {
  const { slug } = useParams() as { slug: string };
  const { t, getLocalized } = useLanguage();
  const { devices: devicesData } = useContent();

  const manual = (instructionsData as InstructionManual[]).find((m) => m.slug === slug);

  if (!manual) {
    notFound();
  }

  // Find linked device
  const device = devicesData.find((d) => d.slug === manual.deviceSlug);

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-8 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-slate-900 transition-colors">
            {t("nav.home")}
          </Link>
          <span>/</span>
          <Link href="/instructions" className="hover:text-slate-900 transition-colors">
            {t("nav.instructions")}
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold truncate max-w-xs">
            {getLocalized(manual.title)}
          </span>
        </nav>

        {/* Top Header Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-700 border border-teal-200">
                {manual.category}
              </span>
              <span className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-slate-100 text-slate-700">
                {manual.version}
              </span>
              <span className="text-xs text-slate-500">
                Updated {manual.updatedAt}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {getLocalized(manual.title)}
            </h1>

            {/* Link back to Device */}
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 pt-1">
              <span>{t("instructions.relatedDevice")}:</span>
              <Link
                href={`/devices/${manual.deviceSlug}`}
                className="font-bold text-sky-600 hover:text-sky-700 hover:underline inline-flex items-center gap-1"
              >
                <span>{getLocalized(manual.deviceName)}</span>
                <ArrowRightIcon size={14} />
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href={`/devices/${manual.deviceSlug}`}
              className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5"
            >
              <MicroscopeIcon size={16} className="text-sky-600" />
              <span>View Device</span>
            </Link>
          </div>
        </div>

        {/* Embedded In-Page PDF Viewer */}
        <div className="mb-14">
          <div className="flex items-center justify-between mb-3 px-1">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-600 flex items-center gap-2">
              <FileTextIcon size={16} className="text-teal-600" />
              <span>Interactive PDF Document Viewer</span>
            </h2>
            <span className="text-xs text-slate-500 font-mono">
              {manual.totalPages} Total Pages • {manual.fileSize}
            </span>
          </div>

          <PdfViewer manual={manual} />
        </div>

        {/* Step-by-Step Text Guide & Video Demonstration side-by-side or stacked */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Step-by-Step Procedure & Safety Advisories (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Safety Box */}
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-6 space-y-3">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                <AlertCircleIcon size={18} className="text-amber-600" />
                <span>{t("instructions.safetyAdvisories")}</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-amber-900">
                {manual.safetyAdvisories.map((advisory, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-2 shrink-0" />
                    <span>{getLocalized(advisory)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Step-by-Step Text Steps */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
                {t("instructions.stepByStep")}
              </h2>

              <div className="space-y-6">
                {manual.steps.map((step) => (
                  <div key={step.stepNumber} className="relative pl-8 border-l-2 border-teal-200 space-y-1.5">
                    {/* Circle badge */}
                    <div className="absolute -left-3.5 top-0 w-7 h-7 rounded-full bg-teal-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                      {step.stepNumber}
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      {getLocalized(step.title)}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {getLocalized(step.description)}
                    </p>

                    {step.tip && (
                      <div className="mt-2 p-2.5 rounded-lg bg-teal-50 border border-teal-100 text-teal-800 text-xs">
                        <span className="font-bold">Protocol Tip: </span>
                        {getLocalized(step.tip)}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Troubleshooting Table */}
            {manual.troubleshooting && manual.troubleshooting.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
                <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
                  {t("instructions.troubleshooting")}
                </h2>
                <div className="space-y-3">
                  {manual.troubleshooting.map((item, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                      <div className="text-xs font-bold text-rose-700">
                        {getLocalized(item.issue)}
                      </div>
                      <div className="text-xs text-slate-700">
                        <span className="font-semibold text-slate-900">Remedy: </span>
                        {getLocalized(item.solution)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Video Demo & Device Summary (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Video Player */}
            {manual.videoEmbedUrl && (
              <VideoEmbed
                videoUrl={manual.videoEmbedUrl}
                videoTitle={getLocalized(manual.videoTitle)}
              />
            )}

            {/* Linked Device Snippet */}
            {device && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Associated Equipment
                </div>
                <div className="flex gap-4 items-center">
                  <img
                    src={device.images[0]}
                    alt={getLocalized(device.name)}
                    className="w-20 h-20 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 line-clamp-2">
                      {getLocalized(device.name)}
                    </h4>
                    <span className="text-xs font-mono text-slate-500 block mt-0.5">
                      {device.modelNumber}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {getLocalized(device.shortDescription)}
                </p>
                <Link
                  href={`/devices/${device.slug}`}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-sky-600 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <span>View Product Details & Specifications</span>
                  <ArrowRightIcon size={14} />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
