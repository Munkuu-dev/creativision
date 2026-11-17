"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { useLanguage } from "@/context/LanguageContext";
import { CheckIcon } from "@/components/ui/Icons";

interface QuoteRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  deviceName?: string;
  modelNumber?: string;
}

export function QuoteRequestModal({
  isOpen,
  onClose,
  deviceName,
  modelNumber,
}: QuoteRequestModalProps) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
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
          <p className="text-xs text-slate-500">
            {deviceName ? `Item: ${deviceName} (${modelNumber || ""})` : ""}
          </p>
          <button
            onClick={handleReset}
            className="mt-4 px-6 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors"
          >
            Close
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {deviceName && (
            <div className="p-3 bg-sky-50/80 rounded-xl border border-sky-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-sky-600 tracking-wider">
                  Target Instrument
                </span>
                <p className="font-semibold text-slate-900 text-xs truncate max-w-xs">{deviceName}</p>
              </div>
              {modelNumber && (
                <span className="px-2 py-1 bg-white rounded-md text-[10px] font-mono text-slate-600 border border-sky-200">
                  {modelNumber}
                </span>
              )}
            </div>
          )}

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
