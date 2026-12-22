"use client";

import React from "react";
import { MinusIcon, PlusIcon } from "@/components/ui/Icons";

/** − [n] + quantity control. "lg" stretches to full width on phones. */
export function QtyStepper({
  value,
  onChange,
  label,
  size = "sm",
}: {
  value: number;
  onChange: (qty: number) => void;
  label: string;
  size?: "sm" | "lg";
}) {
  const btn = size === "lg" ? "w-11 h-11" : "w-8 h-8";
  return (
    <div
      className={`items-center rounded-xl border border-slate-200 bg-white ${
        size === "lg" ? "flex justify-between sm:inline-flex" : "inline-flex"
      }`}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        className={`${btn} flex items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-30 rounded-l-xl`}
        aria-label="−"
      >
        <MinusIcon size={14} />
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={1}
        max={999}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        className={`${size === "lg" ? "flex-1 sm:flex-none sm:w-12" : "w-10"} text-base text-center font-semibold text-slate-900 bg-transparent focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`}
      />
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= 999}
        className={`${btn} flex items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-30 rounded-r-xl`}
        aria-label="+"
      >
        <PlusIcon size={14} />
      </button>
    </div>
  );
}
