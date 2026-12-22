"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { CartIcon, MinusIcon, PlusIcon, TrashIcon } from "@/components/ui/Icons";

/** Header link to the cart page; the badge shows the number of units in the cart. */
export function CartButton({ className = "" }: { className?: string }) {
  const { count, bump } = useCart();
  const { t } = useLanguage();
  const active = usePathname() === "/cart";

  return (
    <Link
      href="/cart"
      className={`relative inline-flex items-center p-1.5 min-[400px]:p-2 rounded-xl border transition-colors ${
        active ? "border-sky-300 bg-sky-50 text-sky-700" : "border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-sky-600"
      } ${className}`}
      aria-label={`${t("cart.title")} (${count})`}
      title={t("cart.title")}
    >
      <CartIcon size={20} />
      {count > 0 && (
        <span
          key={bump}
          className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-sky-600 text-white text-[11px] font-bold leading-5 text-center shadow animate-cart-bump"
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}

interface AddToCartControlProps {
  deviceId: string;
  size?: "sm" | "lg";
}

/**
 * "Add to cart" button. Once the product is in the cart it turns into an inline
 * − n + control that edits the cart quantity directly; at 1 the − becomes a trash icon.
 */
export function AddToCartControl({ deviceId, size = "sm" }: AddToCartControlProps) {
  const { items, add, setQty, remove } = useCart();
  const { t } = useLanguage();
  const qty = items.find((i) => i.id === deviceId)?.qty ?? 0;
  // Typed value while the field is being edited; committed on blur or Enter.
  const [draft, setDraft] = useState<string | null>(null);

  const box = size === "lg" ? "h-12 rounded-2xl text-sm shadow-md shadow-sky-600/20" : "h-9 rounded-xl text-xs shadow-sm";
  const icon = size === "lg" ? 18 : 14;
  const side = size === "lg" ? "w-12" : "w-10";

  if (qty === 0) {
    return (
      <button
        type="button"
        onClick={() => add(deviceId, 1)}
        className={`${box} w-full inline-flex items-center justify-center gap-1.5 bg-sky-600 hover:bg-sky-700 text-white font-bold transition-all active:scale-[0.98]`}
      >
        <CartIcon size={icon} className="shrink-0" />
        <span className="truncate">{t("cart.addToCart")}</span>
      </button>
    );
  }

  const commit = () => {
    if (draft === null) return;
    const n = Math.floor(Number(draft));
    if (Number.isFinite(n) && n >= 1) setQty(deviceId, n);
    setDraft(null);
  };

  return (
    <div
      role="group"
      aria-label={t("cart.quantity")}
      className={`${box} w-full flex items-stretch overflow-hidden bg-sky-600 text-white font-bold`}
    >
      <button
        type="button"
        onClick={() => (qty <= 1 ? remove(deviceId) : setQty(deviceId, qty - 1))}
        className={`${side} shrink-0 flex items-center justify-center hover:bg-sky-700 active:bg-sky-800 transition-colors`}
        aria-label={qty <= 1 ? t("cart.remove") : t("cart.decrease")}
        title={qty <= 1 ? t("cart.remove") : t("cart.decrease")}
      >
        {qty <= 1 ? <TrashIcon size={icon - 2} /> : <MinusIcon size={icon} />}
      </button>
      <label className="flex-1 min-w-0 flex items-center justify-center gap-1 border-x border-white/20 cursor-text">
        <input
          type="number"
          inputMode="numeric"
          min={1}
          max={999}
          value={draft ?? qty}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => e.key === "Enter" && (e.currentTarget as HTMLInputElement).blur()}
          aria-label={t("cart.quantity")}
          className={`${size === "lg" ? "w-12 text-base" : "w-9 text-sm"} bg-transparent text-center text-white font-extrabold focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`}
        />
        <span className="truncate font-semibold text-white/85">{t("cart.items")}</span>
      </label>
      <button
        type="button"
        onClick={() => setQty(deviceId, qty + 1)}
        disabled={qty >= 999}
        className={`${side} shrink-0 flex items-center justify-center hover:bg-sky-700 active:bg-sky-800 disabled:opacity-40 transition-colors`}
        aria-label={t("cart.increase")}
        title={t("cart.increase")}
      >
        <PlusIcon size={icon} />
      </button>
    </div>
  );
}
