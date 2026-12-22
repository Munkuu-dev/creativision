"use client";

import React from "react";
import Link from "next/link";
import { Modal } from "@/components/ui/Modal";
import { useCart } from "@/context/CartContext";
import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";
import { QtyStepper } from "@/components/cart/QtyStepper";
import { TrashIcon } from "@/components/ui/Icons";

/** Popup shown after "Add to cart": go to the cart page or keep browsing. */
export function AddedToCartModal() {
  const { lastAdded, dismissAdded, items, count, setQty, remove } = useCart();
  const { devices } = useContent();
  const { t, getLocalized } = useLanguage();

  const device = lastAdded ? devices.find((d) => d.id === lastAdded.id) : undefined;
  const inCart = device ? (items.find((i) => i.id === device.id)?.qty ?? 0) : 0;

  return (
    <Modal isOpen={Boolean(device)} onClose={dismissAdded} title={t("cart.addedTitle")} maxWidth="md">
      {device && lastAdded && (
        <div className="space-y-5">
          <div className="flex gap-4">
            <div className="w-28 aspect-4/3 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
              {device.images[0] && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={device.images[0]} alt="" className="h-full w-full object-contain" />
              )}
            </div>
            <div className="min-w-0 space-y-1">
              <p className="text-sm font-semibold text-slate-900 line-clamp-2">{getLocalized(device.name)}</p>
              {device.modelNumber && <p className="text-[11px] font-mono text-slate-500">{device.modelNumber}</p>}
              {/* Edit the cart quantity right here; removing the item closes the popup */}
              <div className="flex items-center gap-2 pt-1">
                <QtyStepper value={inCart} onChange={(q) => setQty(device.id, q)} label={t("cart.quantity")} />
                <button
                  type="button"
                  onClick={() => {
                    remove(device.id);
                    dismissAdded();
                  }}
                  className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                  aria-label={t("cart.remove")}
                  title={t("cart.remove")}
                >
                  <TrashIcon size={16} />
                </button>
              </div>
            </div>
          </div>

          <p className="rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600">
            {t("cart.title")}: <span className="font-bold text-slate-900">{items.length}</span> {t("cart.kinds")},{" "}
            <span className="font-bold text-slate-900">{count}</span> {t("cart.items")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={dismissAdded}
              className="rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              {t("cart.continueShopping")}
            </button>
            <Link
              href="/cart"
              onClick={dismissAdded}
              className="rounded-xl bg-sky-600 py-2.5 text-center text-sm font-bold text-white shadow-sm hover:bg-sky-700"
            >
              {t("cart.viewCart")}
            </Link>
          </div>
        </div>
      )}
    </Modal>
  );
}
