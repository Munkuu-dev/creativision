"use client";

import React, { useRef, useState } from "react";
import type { LocalizedString } from "@/lib/types";
import { LANGS, inputClass } from "@/components/admin/FormParts";

const EMPTY: LocalizedString = { mn: "", en: "", ja: "" };

/**
 * Add / remove key feature bullets shown beside the product video. Rows submit
 * `feature`, `feature_en`, `feature_jp`, which the server reads in order.
 */
export function FeaturesEditor({ features }: { features: LocalizedString[] }) {
  const [rows, setRows] = useState(() => features.map((feature, id) => ({ id, feature })));
  const nextId = useRef(features.length);

  const addRow = () => {
    const id = nextId.current++;
    setRows((current) => [...current, { id, feature: EMPTY }]);
  };

  return (
    <div className="space-y-3">
      {rows.length === 0 && <p className="text-xs text-slate-400">No key features yet.</p>}

      {rows.map((row, index) => (
        <div key={row.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700">Feature {index + 1}</span>
            <button
              type="button"
              onClick={() => setRows((current) => current.filter((r) => r.id !== row.id))}
              className="rounded-lg px-2 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50"
            >
              Remove
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            {LANGS.map((lang) => (
              <input
                key={lang.code}
                name={`feature${lang.suffix}`}
                type="text"
                maxLength={300}
                aria-label={`Feature ${index + 1}: ${lang.code}`}
                placeholder={`Feature ${lang.code}`}
                defaultValue={lang.suffix === "" ? row.feature.mn : lang.suffix === "_en" ? row.feature.en : row.feature.ja}
                className={inputClass}
              />
            ))}
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addRow}
        className="rounded-xl border border-dashed border-slate-300 px-4 py-2.5 text-sm font-semibold text-sky-700 hover:bg-sky-50"
      >
        + Add feature
      </button>
    </div>
  );
}
