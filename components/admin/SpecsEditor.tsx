"use client";

import React, { useRef, useState } from "react";
import type { SpecificationItem } from "@/lib/types";
import { LANGS, inputClass } from "@/components/admin/FormParts";

const EMPTY: SpecificationItem = {
  key: { mn: "", en: "", ja: "" },
  value: { mn: "", en: "", ja: "" },
};

const FIELDS = [
  { prop: "key", name: "spec_key", label: "Name" },
  { prop: "value", name: "spec_value", label: "Value" },
] as const;

/**
 * Add / remove rows of technical specifications. Every row submits the same field
 * names (`spec_key`, `spec_value_en`, ...), which the server reads in order.
 */
export function SpecsEditor({ specs }: { specs: SpecificationItem[] }) {
  const [rows, setRows] = useState(() => specs.map((spec, id) => ({ id, spec })));
  const nextId = useRef(specs.length);

  const addRow = () => {
    const id = nextId.current++;
    setRows((current) => [...current, { id, spec: EMPTY }]);
  };

  return (
    <div className="space-y-4">
      {rows.length === 0 && <p className="text-xs text-slate-400">No specifications yet.</p>}

      {rows.map((row, index) => (
        <div key={row.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700">Specification {index + 1}</span>
            <button
              type="button"
              onClick={() => setRows((current) => current.filter((r) => r.id !== row.id))}
              className="rounded-lg px-2 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50"
            >
              Remove
            </button>
          </div>

          {FIELDS.map((field) => (
            <div key={field.name} className="grid grid-cols-1 lg:grid-cols-3 gap-3">
              {LANGS.map((lang) => {
                const text = row.spec[field.prop];
                const fieldName = `${field.name}${lang.suffix}`;
                const label = `${field.label} ${lang.code}`;
                return (
                  <input
                    key={fieldName}
                    name={fieldName}
                    type="text"
                    maxLength={200}
                    aria-label={`Specification ${index + 1}: ${label}`}
                    placeholder={label}
                    defaultValue={lang.suffix === "" ? text.mn : lang.suffix === "_en" ? text.en : text.ja}
                    className={inputClass}
                  />
                );
              })}
            </div>
          ))}
        </div>
      ))}

      <button
        type="button"
        onClick={addRow}
        className="rounded-xl border border-dashed border-slate-300 px-4 py-2.5 text-sm font-semibold text-sky-700 hover:bg-sky-50"
      >
        + Add specification
      </button>
    </div>
  );
}
