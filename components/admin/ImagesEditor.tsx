"use client";

import React, { useRef } from "react";
import { formatBytes } from "@/components/admin/FormParts";
import { MAX_PRODUCT_IMAGES } from "@/lib/product-images";
const MAX_IMAGE = 10 * 1024 * 1024;
const ACCEPT = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];

/** An image already saved on the product (url) or picked in this session (file + object URL preview). */
export interface ImageSlot {
  key: string;
  url: string;
  file?: File;
}

export function slotsFromUrls(urls: string[]): ImageSlot[] {
  return urls.slice(0, MAX_PRODUCT_IMAGES).map((url) => ({ key: url, url }));
}

/**
 * Appends the editor's state to the form data: one "imageOrder" entry per image in display order
 * ("keep:<url>" for saved images, "new:<n>" for the n-th "newImages" file).
 */
export function appendImages(formData: FormData, slots: ImageSlot[]) {
  formData.delete("imageOrder");
  formData.delete("newImages");
  let n = 0;
  for (const s of slots) {
    if (s.file) {
      formData.append("newImages", s.file);
      formData.append("imageOrder", `new:${n++}`);
    } else {
      formData.append("imageOrder", `keep:${s.url}`);
    }
  }
}

interface ImagesEditorProps {
  slots: ImageSlot[];
  onChange: (slots: ImageSlot[]) => void;
  onError: (message: string) => void;
}

export function ImagesEditor({ slots, onChange, onError }: ImagesEditorProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const free = MAX_PRODUCT_IMAGES - slots.length;

  function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (picked.length === 0) return;

    const added: ImageSlot[] = [];
    for (const f of picked) {
      if (!ACCEPT.includes(f.type)) {
        onError(`${f.name}: unsupported file type.`);
        continue;
      }
      if (f.size > MAX_IMAGE) {
        onError(`${f.name} is ${formatBytes(f.size)}; the limit is 10 MB.`);
        continue;
      }
      added.push({ key: `${f.name}-${f.lastModified}-${Math.random()}`, url: URL.createObjectURL(f), file: f });
    }
    if (added.length > free) {
      onError(`Up to ${MAX_PRODUCT_IMAGES} images per product; only the first ${free} were added.`);
      added.splice(free).forEach((s) => URL.revokeObjectURL(s.url));
    }
    onChange([...slots, ...added]);
  }

  function remove(i: number) {
    const s = slots[i];
    if (s.file) URL.revokeObjectURL(s.url);
    onChange(slots.filter((_, j) => j !== i));
  }

  function move(i: number, dir: -1 | 1) {
    const j = i + dir;
    if (j < 0 || j >= slots.length) return;
    const next = slots.slice();
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  }

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {slots.map((s, i) => (
          <div
            key={s.key}
            className="relative aspect-4/3 overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.url} alt="" className="h-full w-full object-contain" />
            {i === 0 && (
              <span className="absolute bottom-1.5 left-1.5 rounded-md bg-sky-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                Cover
              </span>
            )}
            {s.file && (
              <span className="absolute bottom-1.5 right-1.5 rounded-md bg-amber-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                New
              </span>
            )}
            <div className="absolute top-1.5 right-1.5 flex gap-1">
              <SlotButton label="Move left" disabled={i === 0} onClick={() => move(i, -1)}>
                ←
              </SlotButton>
              <SlotButton label="Move right" disabled={i === slots.length - 1} onClick={() => move(i, 1)}>
                →
              </SlotButton>
              <SlotButton label="Remove image" onClick={() => remove(i)} danger>
                ×
              </SlotButton>
            </div>
          </div>
        ))}

        {free > 0 && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="aspect-4/3 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 hover:border-sky-400 hover:bg-sky-50 text-slate-500 hover:text-sky-700 flex flex-col items-center justify-center gap-1 transition-colors"
          >
            <span className="text-2xl leading-none">+</span>
            <span className="text-xs font-semibold">Add image</span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        multiple
        accept={ACCEPT.join(",")}
        onChange={onPick}
        className="hidden"
      />
      <p className="text-[11px] text-slate-500">
        {slots.length} / {MAX_PRODUCT_IMAGES} images. The first one is the cover shown on product cards. JPG, PNG,
        WebP, GIF or AVIF, up to 10 MB each. Every image is shown in a 4:3 frame without cropping, so 4:3 photos
        (e.g. 1200 × 900) fill it completely.
      </p>
    </div>
  );
}

function SlotButton({
  label,
  onClick,
  disabled,
  danger,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`h-6 w-6 rounded-md bg-white/95 text-xs font-bold shadow border border-slate-200 disabled:opacity-30 ${
        danger ? "text-rose-600 hover:bg-rose-50" : "text-slate-700 hover:bg-slate-100"
      }`}
    >
      {children}
    </button>
  );
}
