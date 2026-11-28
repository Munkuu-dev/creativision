import React from "react";

export const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20";

export const LANGS = [
  { suffix: "", label: "Монгол", code: "MN" },
  { suffix: "_en", label: "English", code: "EN" },
  { suffix: "_jp", label: "日本語", code: "JP" },
] as const;

export function Section({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
      <div>
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
        {hint && <p className="text-xs text-slate-500 mt-0.5">{hint}</p>}
      </div>
      {children}
    </section>
  );
}

export function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block text-xs font-semibold text-slate-700 mb-1.5">
      {children}
    </label>
  );
}

/**
 * Renders the same field three times (Mongolian, English, Japanese).
 * Field names follow the storage convention: `name`, `name_en`, `name_jp`.
 */
export function TrilingualField({
  name,
  label,
  values,
  multiline,
  rows = 4,
  maxLength,
}: {
  name: string;
  label: string;
  values: Record<string, string | undefined>;
  multiline?: boolean;
  rows?: number;
  maxLength?: number;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {LANGS.map((lang) => {
        const fieldName = `${name}${lang.suffix}`;
        return (
          <div key={fieldName}>
            <Label htmlFor={fieldName}>
              {label}{" "}
              <span className="ml-1 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                {lang.code}
              </span>
            </Label>
            {multiline ? (
              <textarea
                id={fieldName}
                name={fieldName}
                rows={rows}
                required
                maxLength={maxLength}
                defaultValue={values[fieldName] ?? ""}
                className={`${inputClass} resize-y`}
              />
            ) : (
              <input
                id={fieldName}
                name={fieldName}
                type="text"
                required
                maxLength={maxLength}
                defaultValue={values[fieldName] ?? ""}
                className={inputClass}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export function ErrorBanner({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
      {message}
    </div>
  );
}

export function SubmitBar({ pending, label, cancelHref }: { pending: boolean; label: string; cancelHref: string }) {
  return (
    <div className="flex items-center justify-end gap-3">
      <a href={cancelHref} className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100">
        Cancel
      </a>
      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-sky-700 disabled:opacity-60"
      >
        {pending ? "Saving…" : label}
      </button>
    </div>
  );
}

export function formatBytes(bytes: number) {
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
