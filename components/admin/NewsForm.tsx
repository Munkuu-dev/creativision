"use client";

import React, { useState, useTransition } from "react";
import { saveNews, type FormState } from "@/app/admin/actions";
import type { AdminNews } from "@/lib/types";
import {
  ErrorBanner,
  Label,
  Section,
  SubmitBar,
  TrilingualField,
  formatBytes,
  inputClass,
} from "@/components/admin/FormParts";

const MAX_IMAGE = 10 * 1024 * 1024;

const CATEGORIES: { value: AdminNews["category"]; label: string }[] = [
  { value: "product", label: "Product" },
  { value: "education", label: "Education" },
  { value: "research", label: "Research" },
  { value: "event", label: "Event" },
];

function today() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function NewsForm({ item }: { item?: AdminNews }) {
  const [state, setState] = useState<FormState>();
  const [pending, startTransition] = useTransition();
  const [imagePreview, setImagePreview] = useState<string | undefined>(item?.image);

  const values = (item ?? {}) as Record<string, string | undefined>;

  function onImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return setImagePreview(item?.image);
    if (f.size > MAX_IMAGE) {
      e.target.value = "";
      setState({ error: `Image is ${formatBytes(f.size)}; the limit is 10 MB.` });
      return;
    }
    setImagePreview(URL.createObjectURL(f));
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setState(undefined);
    startTransition(async () => {
      const result = await saveNews(formData);
      if (result) setState(result);
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {item && <input type="hidden" name="id" value={item.id} />}
      <ErrorBanner message={state?.error} />

      <Section title="Title">
        <TrilingualField name="title" label="Title" values={values} maxLength={250} />
      </Section>

      <Section title="Summary" hint="A short intro shown on news cards and as the article's lead paragraph.">
        <TrilingualField name="summary" label="Summary" values={values} multiline rows={3} maxLength={600} />
      </Section>

      <Section title="Content" hint="Full article text. Separate paragraphs with a blank line.">
        <TrilingualField name="content" label="Content" values={values} multiline rows={14} maxLength={50000} />
      </Section>

      <Section title="Details">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="category">Category</Label>
              <select id="category" name="category" defaultValue={item?.category ?? "product"} className={inputClass}>
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="publishedAt">Publish date</Label>
              <input
                id="publishedAt"
                name="publishedAt"
                type="date"
                required
                defaultValue={item?.publishedAt ?? today()}
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label htmlFor="image">Cover image {item ? "(leave empty to keep current)" : ""}</Label>
            <div className="aspect-video w-full overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50 flex items-center justify-center">
              {imagePreview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={imagePreview} alt="" className="h-full w-full object-cover" />
              ) : (
                <span className="text-xs text-slate-400">No image selected</span>
              )}
            </div>
            <input
              id="image"
              name="image"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
              required={!item}
              onChange={onImageChange}
              className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-900 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-slate-700"
            />
            <p className="text-[11px] text-slate-500">JPG, PNG, WebP, GIF or AVIF, up to 10 MB.</p>
          </div>
        </div>
      </Section>

      <SubmitBar pending={pending} label={item ? "Save changes" : "Publish article"} cancelHref="/admin/news" />
    </form>
  );
}
