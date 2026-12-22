"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";
import { submitQuote } from "@/app/actions/quote";
import { QtyStepper } from "@/components/cart/QtyStepper";
import { CartIcon, CheckIcon, ChevronLeftIcon, TrashIcon } from "@/components/ui/Icons";
import type { Device } from "@/lib/types";

const EMPTY_FORM = { name: "", email: "", phone: "", organization: "", message: "" };
// 16px text on phones so iOS Safari does not zoom in when a field is focused
const inputClass =
  "w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-sky-500";

type Step = "cart" | "contact" | "done";
interface Line {
  id: string;
  qty: number;
  device: Device;
}

export function CartPage() {
  const { items, count, setQty, remove, clear } = useCart();
  const { devices } = useContent();
  const { t, getLocalized } = useLanguage();

  const [step, setStep] = useState<Step>("cart");
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Items whose product was deleted since they were added are skipped.
  const lines: Line[] = items.flatMap((item) => {
    const device = devices.find((d) => d.id === item.id);
    return device ? [{ ...item, device }] : [];
  });

  const goTo = (s: Step) => {
    setStep(s);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (lines.length === 0) return setError(t("devices.selectAtLeastOne"));
    setError("");
    setIsSubmitting(true);
    const res = await submitQuote({
      ...form,
      products: lines.map((l) => ({
        name: getLocalized(l.device.name),
        modelNumber: l.device.modelNumber,
        quantity: l.qty,
      })),
    });
    setIsSubmitting(false);
    if (res.ok) {
      clear();
      setForm(EMPTY_FORM);
      goTo("done");
    } else setError(res.error);
  };

  const clearAll = () => {
    if (window.confirm(t("cart.confirmDeleteAll"))) clear();
  };

  return (
    <div className="py-10 bg-slate-50 min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-6">
          <Link href="/" className="hover:text-slate-900">
            {t("nav.home")}
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">{t("cart.title")}</span>
        </nav>

        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{t("cart.title")}</h1>
            <p className="mt-1 text-sm text-slate-500">{t("cart.subtitle")}</p>
          </div>
          <Steps step={step} />
        </div>

        {step === "done" ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center space-y-4">
            <div className="w-14 h-14 mx-auto bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
              <CheckIcon size={32} />
            </div>
            <h2 className="text-lg font-bold text-slate-900">{t("contact.successMessage")}</h2>
            <p className="text-sm text-slate-500">{t("cart.doneText")}</p>
            <Link
              href="/devices"
              className="inline-block rounded-xl bg-sky-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-sky-700"
            >
              {t("cart.continueShopping")}
            </Link>
          </div>
        ) : lines.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 text-slate-400 flex items-center justify-center">
              <CartIcon size={30} />
            </div>
            <p className="text-sm text-slate-500">{t("cart.empty")}</p>
            <Link
              href="/devices"
              className="inline-block rounded-xl bg-sky-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-sky-700"
            >
              {t("cart.browse")}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              {step === "cart" ? (
                <CartTable lines={lines} setQty={setQty} remove={remove} clearAll={clearAll} />
              ) : (
                <ContactForm
                  form={form}
                  setForm={setForm}
                  error={error}
                  isSubmitting={isSubmitting}
                  onSubmit={handleSubmit}
                  onBack={() => goTo("cart")}
                />
              )}
            </div>

            {/* Summary */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">{t("cart.summary")}</h2>
              {step === "contact" && (
                <ul className="divide-y divide-slate-100 text-sm">
                  {lines.map((l) => (
                    <li key={l.id} className="flex items-center gap-2 py-2">
                      <span className="flex-1 truncate text-slate-800">{getLocalized(l.device.name)}</span>
                      <span className="font-semibold text-slate-900">× {l.qty}</span>
                    </li>
                  ))}
                </ul>
              )}
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-500">{t("cart.kindsLabel")}</dt>
                  <dd className="font-semibold text-slate-900">{lines.length}</dd>
                </div>
                <div className="flex justify-between border-t border-slate-100 pt-2">
                  <dt className="text-slate-700 font-semibold">{t("cart.totalQty")}</dt>
                  <dd className="text-lg font-extrabold text-slate-900">
                    {count} <span className="text-sm font-semibold text-slate-500">{t("cart.items")}</span>
                  </dd>
                </div>
              </dl>
              {step === "cart" && (
                <>
                  <button
                    type="button"
                    onClick={() => goTo("contact")}
                    className="w-full rounded-xl bg-sky-600 py-3 text-sm font-bold text-white shadow-md shadow-sky-600/20 hover:bg-sky-700"
                  >
                    {t("cart.checkout")}
                  </button>
                  <Link
                    href="/devices"
                    className="block w-full rounded-xl border border-slate-200 py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    {t("cart.continueShopping")}
                  </Link>
                </>
              )}
              <p className="text-[11px] leading-relaxed text-slate-500">{t("cart.quoteNote")}</p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

function Steps({ step }: { step: Step }) {
  const { t } = useLanguage();
  const steps: { id: Step; label: string }[] = [
    { id: "cart", label: t("cart.stepCart") },
    { id: "contact", label: t("cart.stepContact") },
    { id: "done", label: t("cart.stepDone") },
  ];
  const current = steps.findIndex((s) => s.id === step);
  return (
    <ol className="flex items-center gap-2 text-xs font-semibold">
      {steps.map((s, i) => (
        <li key={s.id} className="flex items-center gap-2">
          {i > 0 && <span className={`h-px w-4 sm:w-8 ${i <= current ? "bg-sky-500" : "bg-slate-300"}`} />}
          <span
            className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] ${
              i < current
                ? "bg-sky-600 text-white"
                : i === current
                  ? "bg-sky-600 text-white ring-4 ring-sky-100"
                  : "bg-slate-200 text-slate-500"
            }`}
          >
            {i < current ? <CheckIcon size={12} /> : i + 1}
          </span>
          <span className={i === current ? "text-slate-900" : "text-slate-500 hidden sm:inline"}>{s.label}</span>
        </li>
      ))}
    </ol>
  );
}

function CartTable({
  lines,
  setQty,
  remove,
  clearAll,
}: {
  lines: Line[];
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clearAll: () => void;
}) {
  const { t, getLocalized } = useLanguage();
  // Most products have no code yet: show the column only when one does.
  const hasCodes = lines.some((l) => l.device.modelNumber);

  const thumb = (d: Device, cls: string) => (
    <Link href={`/devices/${d.slug}`} className={`${cls} aspect-4/3 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white block`}>
      {d.images[0] && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={d.images[0]} alt="" className="h-full w-full object-contain" />
      )}
    </Link>
  );
  const removeBtn = (id: string) => (
    <button
      type="button"
      onClick={() => remove(id)}
      className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
      aria-label={t("cart.remove")}
      title={t("cart.remove")}
    >
      <TrashIcon size={18} />
    </button>
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
      {/* Table on tablets and up */}
      <table className="hidden md:table w-full text-sm">
        <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
          <tr>
            <th className="px-4 py-3 w-28">{t("cart.image")}</th>
            {hasCodes && <th className="px-4 py-3 w-32">{t("cart.code")}</th>}
            <th className="px-4 py-3">{t("cart.product")}</th>
            <th className="px-4 py-3 w-36 text-center">{t("cart.quantity")}</th>
            <th className="px-2 py-3 w-12" />
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {lines.map((l) => (
            <tr key={l.id}>
              <td className="px-4 py-3">{thumb(l.device, "w-20")}</td>
              {hasCodes && (
                <td className="px-4 py-3 font-mono text-xs text-slate-600">{l.device.modelNumber || "—"}</td>
              )}
              <td className="px-4 py-3">
                <Link href={`/devices/${l.device.slug}`} className="font-semibold text-slate-900 hover:text-sky-600">
                  {getLocalized(l.device.name)}
                </Link>
                <p className="text-xs text-slate-500">{getLocalized(l.device.categoryName)}</p>
              </td>
              <td className="px-4 py-3 text-center">
                <QtyStepper value={l.qty} onChange={(q) => setQty(l.id, q)} label={t("cart.quantity")} />
              </td>
              <td className="px-2 py-3 text-right">{removeBtn(l.id)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Cards on phones */}
      <ul className="md:hidden divide-y divide-slate-100">
        {lines.map((l) => (
          <li key={l.id} className="flex gap-3 p-4">
            {thumb(l.device, "w-24 self-start")}
            <div className="min-w-0 flex-1 flex flex-col gap-1">
              <Link href={`/devices/${l.device.slug}`} className="text-sm font-semibold text-slate-900 line-clamp-2">
                {getLocalized(l.device.name)}
              </Link>
              {l.device.modelNumber && (
                <span className="text-[11px] font-mono text-slate-500">
                  {t("cart.code")}: {l.device.modelNumber}
                </span>
              )}
              <div className="mt-1 flex items-center justify-between">
                <QtyStepper value={l.qty} onChange={(q) => setQty(l.id, q)} label={t("cart.quantity")} />
                {removeBtn(l.id)}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-3">
        <Link href="/devices" className="flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900">
          <ChevronLeftIcon size={16} />
          {t("cart.continueShopping")}
        </Link>
        <button
          type="button"
          onClick={clearAll}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-rose-600"
        >
          <TrashIcon size={14} />
          {t("cart.deleteAll")}
        </button>
      </div>
    </div>
  );
}

function ContactForm({
  form,
  setForm,
  error,
  isSubmitting,
  onSubmit,
  onBack,
}: {
  form: typeof EMPTY_FORM;
  setForm: (f: typeof EMPTY_FORM) => void;
  error: string;
  isSubmitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onBack: () => void;
}) {
  const { t } = useLanguage();
  const field = (key: keyof typeof EMPTY_FORM, label: string, type: string, placeholder?: string) => (
    <label className="block">
      <span className="block text-xs font-semibold text-slate-700 mb-1">{label} *</span>
      <input
        type={type}
        required
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        placeholder={placeholder}
        className={inputClass}
      />
    </label>
  );

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
      <h2 className="text-lg font-bold text-slate-900">{t("cart.contactDetails")}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {field("name", t("contact.fullName"), "text")}
        {field("organization", t("contact.organization"), "text")}
        {field("email", t("contact.email"), "email", "you@institution.edu")}
        {field("phone", t("contact.phone"), "tel", "+976 9911-XXXX")}
      </div>
      <label className="block">
        <span className="block text-xs font-semibold text-slate-700 mb-1">{t("contact.message")}</span>
        <textarea
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={inputClass}
        />
      </label>
      {error && <p className="text-sm font-medium text-red-600">{error}</p>}
      <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center justify-center gap-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ChevronLeftIcon size={16} />
          {t("cart.back")}
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-xl bg-sky-600 px-8 py-3 text-sm font-bold text-white shadow-md shadow-sky-600/20 hover:bg-sky-700 disabled:opacity-50"
        >
          {isSubmitting ? t("contact.sending") : t("contact.send")}
        </button>
      </div>
    </form>
  );
}
