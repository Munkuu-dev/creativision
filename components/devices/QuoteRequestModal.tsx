"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { useLanguage } from "@/context/LanguageContext";
import { CheckIcon } from "@/components/ui/Icons";
import { useContent } from "@/context/ContentContext";
import { submitQuote } from "@/app/actions/quote";

interface QuoteRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  deviceName?: string;
  modelNumber?: string;
  /** Pre-selected device ids (e.g. from checkboxes on the product list). */
  initialSelectedIds?: string[];
  onSuccess?: () => void;
}

export function QuoteRequestModal({
  isOpen,
  onClose,
  deviceName,
  modelNumber,
  initialSelectedIds,
  onSuccess,
}: QuoteRequestModalProps) {
  const { t, getLocalized } = useLanguage();
  const { devices } = useContent();
  const [selected, setSelected] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [prevOpen, setPrevOpen] = useState(false);
  if (isOpen !== prevOpen) {
    setPrevOpen(isOpen);
    if (isOpen) {
      const pre = devices.find((d) => d.modelNumber === modelNumber && getLocalized(d.name) === deviceName);
      setSelected(initialSelectedIds ?? (pre ? [pre.id] : []));
      setSearch("");
      setError("");
    }
  }
  const toggle = (id: string) =>
    setSelected((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  const q = search.trim().toLowerCase();
  const visible = devices.filter(
    (d) => !q || `${getLocalized(d.name)} ${d.modelNumber}`.toLowerCase().includes(q)
  );
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selected.length === 0) {
      setError(t("devices.selectAtLeastOne"));
      return;
    }
    setError("");
    setIsSubmitting(true);
    const products = devices
      .filter((d) => selected.includes(d.id))
      .map((d) => ({ name: getLocalized(d.name), modelNumber: d.modelNumber }));
    const res = await submitQuote({ ...formData, products });
    setIsSubmitting(false);
    if (res.ok) {
      setIsSubmitted(true);
      onSuccess?.();
    }
    else setError(res.error);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      organization: "",
      message: "",
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleReset} title={t("devices.requestQuote")} maxWidth="md">
      {isSubmitted ? (
        <div className="text-center py-6 space-y-4">
          <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckIcon size={32} />
          </div>
          <h4 className="text-lg font-bold text-slate-900">
            {t("contact.successMessage")}
          </h4>
          <button
            onClick={handleReset}
            className="mt-4 px-6 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors"
          >
            Close
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              {t("devices.selectProducts")} * <span className="font-normal text-slate-400">({selected.length})</span>
            </label>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("nav.searchPlaceholder")}
              className="w-full mb-2 px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <ul className="max-h-48 overflow-y-auto rounded-lg border border-slate-200 divide-y divide-slate-100">
              {visible.map((d) => (
                <li key={d.id}>
                  <label className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-sky-50/60">
                    <input
                      type="checkbox"
                      checked={selected.includes(d.id)}
                      onChange={() => toggle(d.id)}
                      className="accent-sky-600"
                    />
                    <span className="flex-1 truncate text-slate-800">{getLocalized(d.name)}</span>
                    {d.modelNumber && (
                      <span className="text-[10px] font-mono text-slate-500">{d.modelNumber}</span>
                    )}
                  </label>
                </li>
              ))}
              {visible.length === 0 && <li className="px-3 py-3 text-slate-400">—</li>}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                {t("contact.fullName")} *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Batbayar Dorj"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                {t("contact.organization")} *
              </label>
              <input
                type="text"
                required
                value={formData.organization}
                onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                placeholder="e.g. NUM Physics Dept."
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                {t("contact.email")} *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="you@institution.edu"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                {t("contact.phone")} *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+976 9911-XXXX"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              {t("contact.message")}
            </label>
            <textarea
              rows={3}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell us about required quantity, shipping, or installation requirements..."
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          {error && <p className="text-red-600 font-medium">{error}</p>}

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-semibold shadow-sm transition-colors"
            >
              {isSubmitting ? t("contact.sending") : t("contact.send")}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
