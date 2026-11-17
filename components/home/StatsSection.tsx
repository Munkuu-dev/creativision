"use client";

import React, { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { AwardIcon, MicroscopeIcon, SparklesIcon, ShieldCheckIcon } from "@/components/ui/Icons";

export function StatsSection() {
  const { t } = useLanguage();
  const [counts, setCounts] = useState({ exp: 0, prod: 0, client: 0, sat: 0 });

  useEffect(() => {
    const duration = 1200;
    const steps = 30;
    const intervalTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounts({
        exp: Math.round(14 * progress),
        prod: Math.round(260 * progress),
        client: Math.round(480 * progress),
        sat: +(99.4 * progress).toFixed(1),
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounts({ exp: 14, prod: 260, client: 480, sat: 99.4 });
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  const stats = [
    {
      value: `${counts.exp}+`,
      label: t("home.stats.experience.label"),
      icon: "🏆",
      subtext: "Since 2012",
    },
    {
      value: `${counts.prod}+`,
      label: t("home.stats.products.label"),
      icon: "🔬",
      subtext: "Precision Devices",
    },
    {
      value: `${counts.client}+`,
      label: t("home.stats.clients.label"),
      icon: "🏫",
      subtext: "Schools & Research Institutes",
    },
    {
      value: `${counts.sat}%`,
      label: t("home.stats.satisfaction.label"),
      icon: "⭐",
      subtext: "Customer Rating",
    },
  ];

  return (
    <section className="bg-slate-900 text-white py-14 border-y border-slate-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center sm:items-start text-center sm:text-left">
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-teal-400 font-mono tracking-tight">
                {stat.value}
              </div>
              <div className="mt-2 text-xs sm:text-sm font-bold text-slate-200">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-400 font-medium">
                {stat.subtext}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
