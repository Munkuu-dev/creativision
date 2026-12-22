"use client";

import React from "react";
import Link from "next/link";
import { Device } from "@/lib/types";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { AddToCartControl } from "@/components/cart/CartButtons";
import { useCart } from "@/context/CartContext";

interface DeviceCardProps {
  device: Device;
}

export function DeviceCard({ device }: DeviceCardProps) {
  const { t, getLocalized } = useLanguage();
  const { items } = useCart();
  const inCart = items.find((i) => i.id === device.id)?.qty ?? 0;

  return (
      <div
        className={`group relative flex flex-col rounded-2xl border bg-white shadow-sm hover:shadow-xl hover:border-sky-300 transition-all duration-300 overflow-hidden ${
          inCart ? "border-sky-400" : "border-slate-200/90"
        }`}
      >
        {inCart > 0 && (
          <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-sky-600 text-white shadow-sm text-[11px] font-bold">
            {t("cart.inCart")}: {inCart}
          </span>
        )}
        {/* Top Image Frame */}
        <Link href={`/devices/${device.slug}`} className="relative aspect-4/3 w-full overflow-hidden bg-white border-b border-slate-100 block">
          <img
            src={device.images[0]}
            alt={getLocalized(device.name)}
            loading="lazy"
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/95 text-slate-800 shadow-sm border border-slate-200/60 backdrop-blur-sm">
              {getLocalized(device.categoryName)}
            </span>
          </div>

          {device.modelNumber && (
            <div className="absolute bottom-2 left-3">
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-slate-900/80 text-white backdrop-blur-sm">
                {device.modelNumber}
              </span>
            </div>
          )}
        </Link>

        {/* Content Body */}
        <div className="flex flex-col flex-1 p-5">
          <Link href={`/devices/${device.slug}`}>
            <h3 className="font-bold text-base sm:text-lg text-slate-900 line-clamp-1 group-hover:text-sky-600 transition-colors">
              {getLocalized(device.name)}
            </h3>
          </Link>
          <p className="mt-2 text-xs sm:text-sm text-slate-500 line-clamp-2 leading-relaxed flex-1">
            {getLocalized(device.shortDescription)}
          </p>

          {/* Quick specs highlights */}
          {device.specs && device.specs.length > 0 && (
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span className="truncate max-w-[140px] font-medium">
                {getLocalized(device.specs[0].key)}
              </span>
              <span className="font-mono text-slate-700 truncate max-w-[140px] text-right font-medium">
                {getLocalized(device.specs[0].value)}
              </span>
            </div>
          )}

          {/* Action Row: add to cart (− n + once in the cart), then the details link */}
          <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
            <AddToCartControl deviceId={device.id} />
            <Link
              href={`/devices/${device.slug}`}
              className="inline-flex items-center gap-1.5 py-1 text-xs font-semibold text-slate-500 hover:text-sky-600 transition-colors"
            >
              <span>{t("devices.viewDetails")}</span>
              <ArrowRightIcon size={13} />
            </Link>
          </div>
        </div>
      </div>
  );
}
