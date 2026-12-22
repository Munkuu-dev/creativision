"use client";

import React, { useState } from "react";
import { ZoomInIcon, MaximizeIcon, CloseIcon } from "@/components/ui/Icons";

interface DeviceGalleryProps {
  images: string[];
  title: string;
}

export function DeviceGallery({ images, title }: DeviceGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const activeImage = images[selectedIndex] || images[0];

  return (
    <div className="space-y-4">
      {/* Main Image Frame */}
      <div className="relative group aspect-4/3 rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm flex items-center justify-center">
        <img
          src={activeImage}
          alt={`${title} - view ${selectedIndex + 1}`}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
        />

        {/* Zoom Button Trigger */}
        <button
          type="button"
          onClick={() => setIsZoomed(true)}
          className="absolute bottom-3 right-3 p-2 rounded-xl bg-white/90 hover:bg-white text-slate-700 shadow-md backdrop-blur-sm transition-all opacity-90 group-hover:opacity-100 focus:outline-none"
          aria-label="Zoom image"
        >
          <ZoomInIcon size={18} />
        </button>

        {/* Badge of total images */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/60 text-white text-[10px] font-medium backdrop-blur-sm">
          {selectedIndex + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnails Row */}
      {images.length > 1 && (
        // Fixed 4-column grid (products have at most 4 images), so thumbnails are always the same size
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {images.slice(0, 4).map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`relative aspect-4/3 w-full rounded-xl overflow-hidden border-2 bg-white transition-all ${
                selectedIndex === idx
                  ? "border-sky-500 ring-2 ring-sky-500/20"
                  : "border-slate-200 opacity-70 hover:opacity-100"
              }`}
            >
              <img
                src={img}
                alt={`${title} thumbnail ${idx + 1}`}
                className="w-full h-full object-contain"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {isZoomed && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setIsZoomed(false)}
        >
          <button
            onClick={() => setIsZoomed(false)}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close zoom preview"
          >
            <CloseIcon size={24} />
          </button>
          <div
            className="relative max-w-4xl max-h-[85vh] rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeImage}
              alt={title}
              className="max-w-full max-h-[85vh] object-contain rounded-xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
