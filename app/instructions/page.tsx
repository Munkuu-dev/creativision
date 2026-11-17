"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { InstructionCard } from "@/components/instructions/InstructionCard";
import {
  SearchIcon,
  FileTextIcon,
  DownloadIcon,
  PlayIcon,
  ArrowRightIcon,
  FilterIcon,
} from "@/components/ui/Icons";
import instructionsData from "@/data/instructions.json";
import { InstructionManual } from "@/lib/types";

export default function InstructionsPage() {
  const { t, getLocalized } = useLanguage();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");

  const categories = [
    { id: "all", label: "All Categories / Бүгд" },
    { id: "Optical & Microscopy", label: "Optical & Microscopy" },
    { id: "Analytical Instruments", label: "Analytical Instruments" },
    { id: "Education Tools", label: "Education Tools" },
    { id: "Laboratory Tools", label: "Laboratory Tools" },
  ];

  const filteredInstructions = useMemo(() => {
    return (instructionsData as InstructionManual[]).filter((manual) => {
      if (selectedCategory !== "all" && manual.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const title = getLocalized(manual.title).toLowerCase();
        const device = getLocalized(manual.deviceName).toLowerCase();
        const cat = manual.category.toLowerCase();
        return title.includes(q) || device.includes(q) || cat.includes(q);
      }
      return true;
    });
  }, [selectedCategory, searchQuery, getLocalized]);

  const handleDownload = (manual: InstructionManual) => {
    const element = document.createElement("a");
    const sampleContent = `%PDF-1.4\n% EduLab Technologies Manual\nTitle: ${getLocalized(
      manual.title
    )}\nDevice: ${getLocalized(manual.deviceName)}\nVersion: ${manual.version}\nDate: ${
      manual.updatedAt
    }`;
    const file = new Blob([sampleContent], { type: "application/pdf" });
    element.href = URL.createObjectURL(file);
    element.download = `${manual.slug}.pdf`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-600 block mb-1">
            Documentation & Protocols
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t("instructions.title")}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            {t("instructions.subtitle")}
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs mb-10 space-y-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search manual by title, device name, or category..."
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <SearchIcon size={18} className="absolute left-3.5 top-3 text-slate-600" />
            </div>

            {/* View Mode Toggle: Cards or Table */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl self-start md:self-auto">
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  viewMode === "cards" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Grid Cards
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  viewMode === "table" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Data Table
              </button>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mr-1">
              Category:
            </span>
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-teal-600 text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Counter */}
        <div className="text-xs text-slate-500 mb-6 flex items-center justify-between">
          <span>
            Showing <strong className="text-slate-800">{filteredInstructions.length}</strong> instruction guides
          </span>
          {(selectedCategory !== "all" || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="font-semibold text-teal-600 hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Render: Grid Cards View */}
        {viewMode === "cards" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredInstructions.map((manual) => (
              <InstructionCard key={manual.id} manual={manual} />
            ))}
          </div>
        ) : (
          /* Render: Data Table View */
          <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="py-3.5 px-4">Manual Title</th>
                    <th className="py-3.5 px-4">Associated Device</th>
                    <th className="py-3.5 px-4">Languages</th>
                    <th className="py-3.5 px-4">File Size</th>
                    <th className="py-3.5 px-4">Updated</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredInstructions.map((manual) => (
                    <tr key={manual.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-4 px-4 font-semibold text-slate-900 max-w-xs">
                        <Link
                          href={`/instructions/${manual.slug}`}
                          className="hover:text-teal-600 transition-colors line-clamp-1"
                        >
                          {getLocalized(manual.title)}
                        </Link>
                        <span className="block text-[11px] text-teal-700 font-normal">
                          {manual.category} • {manual.version}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-slate-600">
                        <Link
                          href={`/devices/${manual.deviceSlug}`}
                          className="hover:text-sky-600 transition-colors underline"
                        >
                          {getLocalized(manual.deviceName)}
                        </Link>
                      </td>
                      <td className="py-4 px-4">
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
                      </td>
                      <td className="py-4 px-4 font-mono text-xs text-slate-600">
                        {manual.fileSize}
                      </td>
                      <td className="py-4 px-4 text-slate-600 text-xs">
                        {manual.updatedAt}
                      </td>
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            href={`/instructions/${manual.slug}`}
                            className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-xs"
                          >
                            Open PDF
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDownload(manual)}
                            className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600"
                            title="Download PDF"
                          >
                            <DownloadIcon size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
