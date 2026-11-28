"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  DownloadIcon,
  ZoomInIcon,
  ZoomOutIcon,
  MaximizeIcon,
  MinimizeIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  FileTextIcon,
  AlertCircleIcon,
  CheckIcon,
} from "@/components/ui/Icons";
import { useLanguage } from "@/context/LanguageContext";
import { InstructionManual } from "@/lib/types";

interface PdfViewerProps {
  manual: InstructionManual;
}

export function PdfViewer({ manual }: PdfViewerProps) {
  const { t, getLocalized, language } = useLanguage();
  const [currentPage, setCurrentPage] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const totalPages = manual.totalPages || 12;

  // Handle Fullscreen Toggle
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!isFullscreen) {
      if (containerRef.current.requestFullscreen) {
        containerRef.current.requestFullscreen();
      }
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const handleDownload = () => {
    // Generate clean downloadable file data or download link
    const element = document.createElement("a");
    const sampleContent = `%PDF-1.4\n% EduLab Technologies Official Laboratory Document\nTitle: ${getLocalized(
      manual.title
    )}\nDevice: ${getLocalized(manual.deviceName)}\nVersion: ${manual.version}\nDate: ${
      manual.updatedAt
    }\n\nContents:\n${manual.steps
      .map((s) => `Step ${s.stepNumber}: ${getLocalized(s.title)}\n${getLocalized(s.description)}`)
      .join("\n\n")}`;
    const file = new Blob([sampleContent], { type: "application/pdf" });
    element.href = URL.createObjectURL(file);
    element.download = `${manual.slug}.pdf`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Zoom controls
  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 15, 175));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 15, 65));
  const handleResetZoom = () => setZoomLevel(100);

  // Page nav
  const handlePrevPage = () => setCurrentPage((p) => Math.max(p - 1, 1));
  const handleNextPage = () => setCurrentPage((p) => Math.min(p + 1, totalPages));

  return (
    <div
      ref={containerRef}
      className={`rounded-2xl border border-slate-300 bg-slate-900 shadow-xl overflow-hidden flex flex-col transition-all ${
        isFullscreen ? "fixed inset-0 z-50 rounded-none border-none" : "w-full"
      }`}
    >
      {/* Viewer Toolbar */}
      <div className="bg-slate-800 text-slate-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/80">
        {/* Left: Document info */}
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
            <FileTextIcon size={18} />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-white truncate max-w-[200px] sm:max-w-xs md:max-w-md">
              {getLocalized(manual.title)}
            </div>
            <div className="text-[10px] text-slate-400">
              PDF • {manual.fileSize} • {manual.version}
            </div>
          </div>
        </div>

        {/* Center: Page Navigation */}
        <div className="flex items-center gap-1.5 bg-slate-900/80 px-2 py-1 rounded-xl border border-slate-700">
          <button
            type="button"
            onClick={handlePrevPage}
            disabled={currentPage <= 1}
            className="p-1 rounded hover:bg-slate-700 text-slate-300 disabled:opacity-40 transition-colors"
            title="Previous Page"
            aria-label="Previous Page"
          >
            <ChevronLeftIcon size={16} />
          </button>
          <span className="text-xs font-mono px-2 text-slate-200">
            {currentPage} <span className="text-slate-500">/</span> {totalPages}
          </span>
          <button
            type="button"
            onClick={handleNextPage}
            disabled={currentPage >= totalPages}
            className="p-1 rounded hover:bg-slate-700 text-slate-300 disabled:opacity-40 transition-colors"
            title="Next Page"
            aria-label="Next Page"
          >
            <ChevronRightIcon size={16} />
          </button>
        </div>

        {/* Right: Zoom & Download & Fullscreen Controls */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Zoom Out */}
          <button
            type="button"
            onClick={handleZoomOut}
            className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-300 transition-colors"
            title={t("instructions.zoomOut")}
            aria-label={t("instructions.zoomOut")}
          >
            <ZoomOutIcon size={16} />
          </button>
          <span className="text-[11px] font-mono text-slate-300 hidden sm:inline-block w-10 text-center">
            {zoomLevel}%
          </span>
          {/* Zoom In */}
          <button
            type="button"
            onClick={handleZoomIn}
            className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-300 transition-colors"
            title={t("instructions.zoomIn")}
            aria-label={t("instructions.zoomIn")}
          >
            <ZoomInIcon size={16} />
          </button>
          {/* Fit Width */}
          <button
            type="button"
            onClick={handleResetZoom}
            className="px-2 py-1 rounded-lg text-[11px] font-medium hover:bg-slate-700 text-slate-300 transition-colors hidden md:inline-block"
          >
            {t("instructions.resetZoom")}
          </button>

          <div className="h-4 w-px bg-slate-700 mx-1 hidden sm:block" />

          {/* Fullscreen */}
          <button
            type="button"
            onClick={toggleFullscreen}
            className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-300 transition-colors"
            title={isFullscreen ? "Exit Fullscreen" : t("instructions.fullscreen")}
            aria-label={isFullscreen ? "Exit Fullscreen" : t("instructions.fullscreen")}
          >
            {isFullscreen ? <MinimizeIcon size={16} /> : <MaximizeIcon size={16} />}
          </button>

          {/* Download Button */}
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold shadow-sm transition-colors active:scale-95"
            title={t("instructions.downloadPdf")}
          >
            <DownloadIcon size={14} />
            <span className="hidden sm:inline">{t("instructions.downloadPdf")}</span>
          </button>
        </div>
      </div>

      {/* Mobile Fallback Banner */}
      <div className="md:hidden bg-amber-500/10 border-b border-amber-500/20 px-4 py-2 flex items-center justify-between text-xs text-amber-300">
        <span>{t("instructions.mobileFallbackNotice")}</span>
        <button
          onClick={handleDownload}
          className="ml-2 font-bold underline shrink-0 hover:text-white"
        >
          Download
        </button>
      </div>

      {/* PDF Document Canvas Viewport */}
      <div className="flex-1 overflow-auto p-4 sm:p-8 flex items-center justify-center min-h-[500px] sm:min-h-[620px] bg-slate-950/60">
        <div
          style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: "top center" }}
          className="w-full max-w-2xl bg-white text-slate-900 rounded-xl shadow-2xl p-6 sm:p-10 border border-slate-200 transition-transform duration-200"
        >
          {/* Header of Simulated PDF Page */}
          <div className="flex items-center justify-between border-b-2 border-slate-900 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-sky-600 text-white flex items-center justify-center font-bold text-xs">
                EL
              </div>
              <div>
                <div className="font-extrabold text-xs tracking-wider uppercase text-slate-900">
                  EduLab Technologies Metrology
                </div>
                <div className="text-[10px] text-slate-500">Official Standard Operating Procedure</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-mono font-bold text-slate-700">DOC: {manual.slug}</div>
              <div className="text-[9px] text-slate-500">PAGE {currentPage} OF {totalPages}</div>
            </div>
          </div>

          {/* Dynamic Page Content */}
          {currentPage === 1 ? (
            /* Page 1: Cover & Overview */
            <div className="space-y-6">
              <div className="text-center py-6 border-b border-slate-100">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-100 text-sky-800">
                  Technical Operating Guide
                </span>
                <h1 className="mt-4 text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                  {getLocalized(manual.title)}
                </h1>
                <p className="mt-2 text-sm text-sky-700 font-semibold">
                  Model: {getLocalized(manual.deviceName)}
                </p>
                <div className="mt-4 flex items-center justify-center gap-4 text-xs text-slate-500">
                  <span>Version {manual.version}</span>
                  <span>•</span>
                  <span>Revision: {manual.updatedAt}</span>
                  <span>•</span>
                  <span>ISO 9001:2015 Compliant</span>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                  1. Instrument Scope & Purpose
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed text-justify">
                  {getLocalized(manual.overview)}
                </p>
              </div>

              {/* Safety notice in page */}
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                <div className="flex items-center gap-2 text-amber-800 font-bold text-xs mb-1">
                  <AlertCircleIcon size={16} />
                  <span>Important Safety & Handling Notice</span>
                </div>
                <ul className="list-disc list-inside text-[11px] text-amber-900 space-y-1">
                  {manual.safetyAdvisories.map((adv, idx) => (
                    <li key={idx}>{getLocalized(adv)}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : currentPage <= 1 + manual.steps.length ? (
            /* Steps pages */
            (() => {
              const step = manual.steps[currentPage - 2];
              return (
                <div className="space-y-6">
                  <div className="border-b border-slate-200 pb-3">
                    <span className="text-[11px] font-bold text-sky-600 uppercase tracking-widest">
                      Section 2: Operating Sequence
                    </span>
                    <h2 className="text-lg font-bold text-slate-900 mt-1">
                      Step {step.stepNumber}: {getLocalized(step.title)}
                    </h2>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                    {getLocalized(step.description)}
                  </p>

                  {/* Schematic vector diagram box */}
                  <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center mb-2 font-mono font-bold text-lg">
                      #{step.stepNumber}
                    </div>
                    <span className="text-xs font-semibold text-slate-800">
                      Figure {step.stepNumber}.1: Setup Configuration
                    </span>
                    <span className="text-[10px] text-slate-500 mt-1">
                      Follow orientation marks and tighten locking thumb-screws
                    </span>
                  </div>

                  {step.tip && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-xs">
                      <span className="font-bold">Engineer Tip: </span>
                      {getLocalized(step.tip)}
                    </div>
                  )}
                </div>
              );
            })()
          ) : (
            /* Maintenance & Troubleshooting Page */
            <div className="space-y-6">
              <div className="border-b border-slate-200 pb-3">
                <span className="text-[11px] font-bold text-sky-600 uppercase tracking-widest">
                  Section 3: Maintenance & Diagnostic Matrix
                </span>
                <h2 className="text-lg font-bold text-slate-900 mt-1">
                  Troubleshooting & Verification
                </h2>
              </div>

              <div className="space-y-4">
                {manual.troubleshooting.map((item, idx) => (
                  <div key={idx} className="p-3 rounded-lg border border-slate-200 bg-slate-50">
                    <div className="font-semibold text-xs text-rose-700">
                      Symptom: {getLocalized(item.issue)}
                    </div>
                    <div className="mt-1 text-xs text-slate-700">
                      <span className="font-semibold text-slate-900">Corrective Action: </span>
                      {getLocalized(item.solution)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-200 text-center text-[10px] text-slate-500">
                End of Technical Document. For spare parts and calibration, contact creativision.num@gmail.com.
              </div>
            </div>
          )}

          {/* Footer of simulated PDF page */}
          <div className="mt-10 pt-4 border-t border-slate-200 flex items-center justify-between text-[9px] text-slate-400">
            <span>EduLab Instruments Co., Ltd. • Confidential Document</span>
            <span>https://edulab-tech.mn</span>
          </div>
        </div>
      </div>
    </div>
  );
}
