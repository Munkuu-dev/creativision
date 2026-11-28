"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useContent } from "@/context/ContentContext";
import { DeviceCard } from "@/components/devices/DeviceCard";
import { ArrowRightIcon } from "@/components/ui/Icons";

export function FeaturedDevices() {
  const { t } = useLanguage();
  const { devices: devicesData } = useContent();

  const featuredList = devicesData.filter((d) => d.featured).slice(0, 6);

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-sky-600 block mb-1">
              Laboratory Catalog
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t("home.featuredTitle")}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
              {t("home.featuredSubtitle")}
            </p>
          </div>

          <Link
            href="/devices"
            className="inline-flex items-center gap-2 text-sm font-bold text-sky-600 hover:text-sky-700 transition-colors group shrink-0"
          >
            <span>{t("home.viewAllDevices")}</span>
            <ArrowRightIcon size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Grid of Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featuredList.map((device) => (
            <DeviceCard key={device.id} device={device} />
          ))}
        </div>
      </div>
    </section>
  );
}
