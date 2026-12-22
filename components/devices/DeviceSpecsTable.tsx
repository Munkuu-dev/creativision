"use client";

import React from "react";
import { SpecificationItem } from "@/lib/types";
import { useLanguage } from "@/context/LanguageContext";

export function DeviceSpecsTable({ specs }: { specs: SpecificationItem[] }) {
  const { getLocalized } = useLanguage();

  if (!specs || specs.length === 0) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <table className="w-full text-left text-sm">
        <tbody>
          {specs.map((spec, index) => (
            <tr key={index} className="border-b border-slate-200 last:border-b-0">
              <th
                scope="row"
                className="w-2/5 sm:w-1/3 align-top py-3.5 px-4 font-bold text-slate-900 bg-slate-100"
              >
                {getLocalized(spec.key)}
              </th>
              <td className="align-top py-3.5 px-4 text-slate-700 break-words">
                {getLocalized(spec.value)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
