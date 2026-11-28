"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRightIcon, CheckIcon, ShieldCheckIcon } from "@/components/ui/Icons";

export function AboutSnippet() {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Image with badges (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-4/3 sm:aspect-1/1 border-4 border-slate-100">
              <img
                src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80"
                alt="EduLab Engineering Team"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-white/95 backdrop-blur-md shadow-lg border border-white/50">
                <div className="text-xs font-bold text-slate-900">
                  Ulaanbaatar Metrology & Calibration Hub
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Pre-delivery verification for 100% of dispatched instruments
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Mission and Details (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
              Our Commitment
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {t("home.aboutSnippetTitle")}
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t("home.aboutSnippetText")}
            </p>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon size={13} />
                </div>
                <span className="text-xs sm:text-sm font-medium text-slate-700">
                  Certified metrology accuracy
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon size={13} />
                </div>
                <span className="text-xs sm:text-sm font-medium text-slate-700">
                  Cyrillic & English manuals
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon size={13} />
                </div>
                <span className="text-xs sm:text-sm font-medium text-slate-700">
                  On-site laboratory installation
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon size={13} />
                </div>
                <span className="text-xs sm:text-sm font-medium text-slate-700">
                  24-month hardware warranty
                </span>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-sky-600 text-white font-bold text-xs sm:text-sm shadow-md transition-colors"
              >
                <span>{t("home.learnMoreAbout")}</span>
                <ArrowRightIcon size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
