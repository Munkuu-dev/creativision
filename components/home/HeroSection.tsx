"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRightIcon, ShieldCheckIcon, MicroscopeIcon, SparklesIcon } from "@/components/ui/Icons";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/70 via-white to-slate-50 pt-12 pb-20 lg:pt-20 lg:pb-28">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-sky-200/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-teal-200/40 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline and CTAs (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/80 border border-sky-200/80 text-sky-800 text-xs font-semibold shadow-xs">
              <SparklesIcon size={14} className="text-sky-600" />
              <span>{t("home.heroBadge")}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
              <span>{t("home.heroTitle1")} </span>
              <span className="bg-gradient-to-r from-sky-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
                {t("home.heroTitle2")}
              </span>
            </h1>

            {/* Tagline / Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t("home.heroDescription")}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Link
                href="/devices"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-lg shadow-sky-600/25 hover:shadow-sky-600/40 transition-all active:scale-95"
              >
                <span>{t("home.exploreCatalog")}</span>
                <ArrowRightIcon size={16} />
              </Link>

              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm border border-slate-200 shadow-sm transition-all active:scale-95"
              >
                <span>{t("home.contactSales")}</span>
              </Link>
            </div>

            {/* Quality Seals */}
            <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheckIcon size={16} className="text-emerald-500" />
                <span>ISO 9001:2015 Calibration</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheckIcon size={16} className="text-emerald-500" />
                <span>CE & RoHS Compliant</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheckIcon size={16} className="text-emerald-500" />
                <span>Bilingual PDF Guides</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Graphic (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 group aspect-4/3 sm:aspect-1/1">
                <img
                  src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80"
                  alt="Laboratory Research"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                />

                {/* Glassmorphic floating card 1 */}
                <div className="absolute top-4 left-4 p-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-white/40 shadow-xl max-w-[210px] animate-fade-in">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Live Precision Lab
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-900">
                    Spectroscopy & Optical Analysis
                  </div>
                </div>

                {/* Glassmorphic floating card 2 */}
                <div className="absolute bottom-4 right-4 p-3.5 rounded-2xl bg-slate-900/90 text-white backdrop-blur-md border border-slate-700 shadow-xl max-w-[220px]">
                  <div className="text-[10px] font-mono text-cyan-400 font-semibold mb-0.5">
                    MODEL: EL-SPEC-721G
                  </div>
                  <div className="text-xs font-bold">1200 lines/mm Holographic Grating</div>
                  <div className="text-[10px] text-slate-300 mt-1">Stray light &lt;0.2%T</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
