"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRightIcon, MailIcon, PhoneIcon } from "@/components/ui/Icons";
import companyData from "@/data/company.json";

export function HomeCta() {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-sky-600 via-sky-700 to-teal-800 p-8 sm:p-12 lg:p-16 text-white shadow-xl relative overflow-hidden">
          {/* Subtle Circles Background */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-white/10 blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/20 text-white backdrop-blur-sm inline-block">
              Consultation & Quotes
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              {t("home.ctaTitle")}
            </h2>
            <p className="text-sm sm:text-base text-sky-100 leading-relaxed">
              {t("home.ctaText")}
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-slate-900 hover:bg-sky-50 font-bold text-sm shadow-md transition-all active:scale-95"
              >
                <span>{t("home.contactSales")}</span>
                <ArrowRightIcon size={16} />
              </Link>

              <a
                href={`tel:${companyData.contact.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-sky-900/40 hover:bg-sky-900/60 text-white font-semibold text-sm border border-white/20 backdrop-blur-sm transition-all"
              >
                <PhoneIcon size={16} />
                <span>{companyData.contact.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
