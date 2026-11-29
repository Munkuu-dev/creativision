"use client";

import React, { useState, useTransition } from "react";
import { saveProduct, type FormState } from "@/app/admin/actions";
import { extractYouTubeId, youTubeThumbnail } from "@/lib/youtube";
import type { AdminProduct } from "@/lib/types";
import {
  ErrorBanner,
  Label,
  Section,
  SubmitBar,
  TrilingualField,
  formatBytes,
  inputClass,
} from "@/components/admin/FormParts";
import { SpecsEditor } from "@/components/admin/SpecsEditor";
import { DEFAULT_WARRANTY_MONTHS, MAX_WARRANTY_MONTHS } from "@/lib/services/labels";

const MAX_IMAGE = 10 * 1024 * 1024;
const MAX_PDF = 50 * 1024 * 1024;

const CATEGORIES: { value: AdminProduct["category"]; label: string }[] = [
  { value: "general", label: "General Products" },
  { value: "kenis", label: "Kenis Products" },
];

export function ProductForm({ product }: { product?: AdminProduct }) {
  const [state, setState] = useState<FormState>();
  const [pending, startTransition] = useTransition();
  const [imagePreview, setImagePreview] = useState<string | undefined>(product?.image);
  const [pdfName, setPdfName] = useState<string | undefined>();
  const [videoUrl, setVideoUrl] = useState(product?.videoUrl ?? "");

  const values = (product ?? {}) as Record<string, string | undefined>;
  const videoThumb = videoUrl ? youTubeThumbnail(videoUrl) : null;
  const videoInvalid = videoUrl.trim() !== "" && !extractYouTubeId(videoUrl);

  function onImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return setImagePreview(product?.image);
    if (f.size > MAX_IMAGE) {
      e.target.value = "";
      setState({ error: `Image is ${formatBytes(f.size)}; the limit is 10 MB.` });
      return;
    }
    setImagePreview(URL.createObjectURL(f));
  }

  function onPdfChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f && f.size > MAX_PDF) {
      e.target.value = "";
      setState({ error: `Manual is ${formatBytes(f.size)}; the limit is 50 MB.` });
      return setPdfName(undefined);
    }
    setPdfName(f ? `${f.name} (${formatBytes(f.size)})` : undefined);
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setState(undefined);
    startTransition(async () => {
      const result = await saveProduct(formData);
      if (result) setState(result);
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {product && <input type="hidden" name="id" value={product.id} />}
      <ErrorBanner message={state?.error} />

      <Section title="Name" hint="Product name in Mongolian, English and Japanese.">
        <TrilingualField name="name" label="Name" values={values} maxLength={200} />
      </Section>

      <Section title="Description" hint="Shown on the product card and detail page.">
        <TrilingualField name="description" label="Description" values={values} multiline rows={6} maxLength={5000} />
      </Section>

      <Section title="Classification" hint="Category drives the Devices page filter.">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="category">Category</Label>
            <select id="category" name="category" defaultValue={product?.category ?? "general"} className={inputClass}>
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Section>

      <Section title="Warranty" hint="Shown on the product detail page. Enter 0 to hide it.">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="warrantyMonths">Warranty (months)</Label>
            <input
              id="warrantyMonths"
              name="warrantyMonths"
              type="number"
              inputMode="numeric"
              min={0}
              max={MAX_WARRANTY_MONTHS}
              step={1}
              required
              defaultValue={product?.extra?.warrantyMonths ?? DEFAULT_WARRANTY_MONTHS}
              className={inputClass}
            />
          </div>
        </div>
      </Section>

      <Section
        title="Technical specifications"
        hint="Name and value of each row. Mongolian is required; empty English or Japanese falls back to another language."
      >
        <SpecsEditor specs={product?.extra?.specs ?? []} />
      </Section>

      <Section title="Media">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Image */}
          <div className="space-y-3">
            <Label htmlFor="image">Product image {product ? "(leave empty to keep current)" : ""}</Label>
            <div className="aspect-4/3 w-full overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50 flex items-center justify-center">
              {imagePreview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={imagePreview} alt="" className="h-full w-full object-contain" />
              ) : (
                <span className="text-xs text-slate-400">No image selected</span>
              )}
            </div>
            <input
              id="image"
              name="image"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
              required={!product}
              onChange={onImageChange}
              className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-900 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-slate-700"
            />
            <p className="text-[11px] text-slate-500">JPG, PNG, WebP, GIF or AVIF, up to 10 MB.</p>
          </div>

          <div className="space-y-6">
            {/* Manual PDF */}
            <div className="space-y-2">
              <Label htmlFor="manualPdf">Manual (PDF)</Label>
              {product?.manualPdf && (
                <div className="flex flex-wrap items-center gap-3 rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs">
                  <a href={product.manualPdf} target="_blank" rel="noopener noreferrer" className="font-semibold text-sky-700 underline">
                    View current manual
                  </a>
                  <label className="flex items-center gap-1.5 text-slate-600">
                    <input type="checkbox" name="removeManual" className="rounded" /> Remove
                  </label>
                </div>
              )}
              <input
                id="manualPdf"
                name="manualPdf"
                type="file"
                accept="application/pdf"
                onChange={onPdfChange}
                className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-900 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-slate-700"
              />
              <p className="text-[11px] text-slate-500">
                {pdfName ?? "Optional. PDF up to 50 MB. Uploading a new file replaces the current one."}
              </p>
            </div>

            {/* YouTube */}
            <div className="space-y-2">
              <Label htmlFor="videoUrl">YouTube video URL</Label>
              <input
                id="videoUrl"
                name="videoUrl"
                type="url"
                placeholder="https://www.youtube.com/watch?v=…"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                className={`${inputClass} ${videoInvalid ? "border-rose-400" : ""}`}
              />
              {videoInvalid ? (
                <p className="text-[11px] text-rose-600">This doesn&apos;t look like a YouTube video link.</p>
              ) : videoThumb ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={videoThumb} alt="Video thumbnail" className="w-48 rounded-lg border border-slate-200" />
              ) : (
                <p className="text-[11px] text-slate-500">Optional. watch, youtu.be, shorts and embed links all work.</p>
              )}
            </div>
          </div>
        </div>
      </Section>

      <SubmitBar pending={pending} label={product ? "Save changes" : "Create product"} cancelHref="/admin/products" />
    </form>
  );
}
