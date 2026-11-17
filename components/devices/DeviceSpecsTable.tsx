"use client";

import React from "react";
import { SpecificationItem } from "@/lib/types";
import { useLanguage } from "@/context/LanguageContext";

export function DeviceSpecsTable({ specs }: { specs: SpecificationItem[] }) {
  const { getLocalized } = useLanguage();

  if (!specs || specs.length === 0) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm bg-white">
      <table className="w-full text-left text-xs sm:text-sm">
        <tbody className="divide-y divide-slate-100">
          {specs.map((spec, index) => (
            <tr
              key={index}
              className={index % 2 === 0 ? "bg-white" : "bg-slate-50/60 hover:bg-slate-100/40"}
            >
              <td className="w-1/3 py-3 px-4 font-semibold text-slate-700 bg-slate-50/30">
                {getLocalized(spec.key)}
              </td>
              <td className="py-3 px-4 text-slate-800 font-mono text-xs sm:text-sm">
                {getLocalized(spec.value)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
