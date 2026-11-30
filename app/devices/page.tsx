"use client";

import React, { useState, useMemo, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useContent } from "@/context/ContentContext";
import { DeviceCard } from "@/components/devices/DeviceCard";
import { QuoteRequestModal } from "@/components/devices/QuoteRequestModal";
import {
  SearchIcon,
  AlertCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/ui/Icons";
import { CATEGORY_NAMES, PRODUCT_CATEGORIES } from "@/lib/services/labels";

const PAGE_SIZE = 6;

export default function DevicesPage() {
  const { t, getLocalized } = useLanguage();
  const { devices: devicesData } = useContent();

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<"newest" | "nameAsc" | "nameDesc">("newest");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const resultsRef = useRef<HTMLDivElement>(null);
  const [pickedIds, setPickedIds] = useState<string[]>([]);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const togglePick = (id: string) =>
    setPickedIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  // Categories list
  const categories = [
    { id: "all", label: t("devices.allCategories") },
    ...PRODUCT_CATEGORIES.map((id) => ({ id, label: getLocalized(CATEGORY_NAMES[id]) })),
  ];

  // Filter and sort devices
  const filteredDevices = useMemo(() => {
    return devicesData
      .filter((device) => {
        // Category filter
        if (selectedCategory !== "all" && device.category !== selectedCategory) {
          return false;
        }
        // Search filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const name = getLocalized(device.name).toLowerCase();
          const desc = getLocalized(device.shortDescription).toLowerCase();
          const model = device.modelNumber.toLowerCase();
          const tags = device.tags.join(" ").toLowerCase();
          return (
            name.includes(q) ||
            desc.includes(q) ||
            model.includes(q) ||
            tags.includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "nameAsc") {
          return getLocalized(a.name).localeCompare(getLocalized(b.name));
        }
        if (sortBy === "nameDesc") {
          return getLocalized(b.name).localeCompare(getLocalized(a.name));
        }
        // newest (by id reverse)
        return b.id.localeCompare(a.id);
      });
  }, [devicesData, selectedCategory, searchQuery, sortBy, getLocalized]);

  const totalPages = Math.max(1, Math.ceil(filteredDevices.length / PAGE_SIZE));
  // Clamp in case the device list shrinks while on a later page
  const page = Math.min(currentPage, totalPages);
  const pageStart = (page - 1) * PAGE_SIZE;
  const displayedDevices = filteredDevices.slice(pageStart, pageStart + PAGE_SIZE);

  const goToPage = (next: number) => {
    setCurrentPage(next);
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleResetFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    setSortBy("newest");
    setCurrentPage(1);
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Title & Subtitle */}
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-600 block mb-1">
            Certified Scientific Equipment
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t("devices.title")}
          </h1>
        </div>

        {/* Filter Controls Bar */}
        <div
          id="select"
          className="scroll-mt-24 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs mb-10 space-y-4"
        >
          {/* Top row: Search and Sort */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder={t("devices.searchDevice")}
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <SearchIcon size={18} className="absolute left-3.5 top-3 text-slate-600" />
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-2 shrink-0">
              <label htmlFor="sort-select" className="text-xs font-semibold text-slate-500">
                {t("devices.sortBy")}:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as any);
                  setCurrentPage(1);
                }}
                className="px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-700"
              >
                <option value="newest">{t("devices.sortNewest")}</option>
                <option value="nameAsc">{t("devices.sortNameAsc")}</option>
                <option value="nameDesc">{t("devices.sortNameDesc")}</option>
              </select>
            </div>
          </div>

          {/* Bottom row: Category Pills */}
          <div className="pt-3 border-t border-slate-100">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mr-1">
                {t("devices.categoryLabel")}:
              </span>
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setCurrentPage(1);
                    }}
                    className={`px-3 py-2.5 sm:py-1.5 rounded-xl text-xs font-semibold transition-all ${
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
        </div>

        {/* Results Count & Reset */}
        <div
          ref={resultsRef}
          className="scroll-mt-24 flex items-center justify-between text-xs text-slate-500 mb-6"
        >
          <span>
            Showing{" "}
            <strong className="text-slate-800">
              {displayedDevices.length > 0
                ? `${pageStart + 1}–${pageStart + displayedDevices.length}`
                : 0}
            </strong>{" "}
            of{" "}
            <strong className="text-slate-800">{filteredDevices.length}</strong> devices
          </span>
          {(selectedCategory !== "all" || searchQuery) && (
            <button
              onClick={handleResetFilters}
              className="font-semibold text-sky-600 hover:underline"
            >
              {t("devices.resetFilters")}
            </button>
          )}
        </div>

        {/* Product Cards Grid or Empty State */}
        {displayedDevices.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {displayedDevices.map((device) => (
              <DeviceCard
                key={device.id}
                device={device}
                selected={pickedIds.includes(device.id)}
                onToggleSelect={togglePick}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center bg-white rounded-2xl border border-dashed border-slate-300 p-8 max-w-md mx-auto">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <AlertCircleIcon size={24} />
            </div>
            <h3 className="font-bold text-base text-slate-800">{t("devices.noProductsFound")}</h3>
            <p className="mt-1 text-xs text-slate-500">
              Try adjusting your search keywords or clearing active filters.
            </p>
            <button
              onClick={handleResetFilters}
              className="mt-4 px-4 py-2 bg-sky-600 text-white rounded-xl text-xs font-semibold hover:bg-sky-700 transition-colors"
            >
              {t("devices.resetFilters")}
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav aria-label="Pagination" className="mt-12 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => goToPage(page - 1)}
              disabled={page === 1}
              aria-label={t("devices.prevPage")}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors disabled:opacity-40 disabled:pointer-events-none"
            >
              <ChevronLeftIcon size={18} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => goToPage(n)}
                aria-current={n === page ? "page" : undefined}
                className={`min-w-10 h-10 px-3 rounded-xl text-sm font-bold transition-colors ${
                  n === page
                    ? "bg-sky-600 text-white shadow-xs"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={() => goToPage(page + 1)}
              disabled={page === totalPages}
              aria-label={t("devices.nextPage")}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors disabled:opacity-40 disabled:pointer-events-none"
            >
              <ChevronRightIcon size={18} />
            </button>
          </nav>
        )}
      </div>

      {pickedIds.length > 0 && (
        // Sticky rather than fixed, so it stops above the footer instead of covering it
        <div className="sticky bottom-4 z-40 mt-8 mx-4 sm:mx-auto max-w-xl flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-slate-900 text-white shadow-2xl">
          <span className="text-sm font-semibold">
            {t("devices.select")}: {pickedIds.length}
          </span>
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPickedIds([])}
              className="px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-white"
            >
              {t("devices.clearSelection")}
            </button>
            <button
              type="button"
              onClick={() => setQuoteOpen(true)}
              className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold"
            >
              {t("devices.quoteSelected")}
            </button>
          </div>
        </div>
      )}

      <QuoteRequestModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        initialSelectedIds={pickedIds}
        onSuccess={() => setPickedIds([])}
      />
    </div>
  );
}
