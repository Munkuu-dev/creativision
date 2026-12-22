"use client";

import React, { createContext, useContext, useState, useSyncExternalStore } from "react";

export interface CartItem {
  id: string;
  qty: number;
}

interface CartContextType {
  items: CartItem[];
  /** Total number of units in the cart (shown on the header badge). */
  count: number;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  /** The item just added, shown in the "added to cart" popup until dismissed. */
  lastAdded: CartItem | null;
  dismissAdded: () => void;
  /** Increments on every add, so the badge can replay its bump animation. */
  bump: number;
}

const STORAGE_KEY = "edulab_cart";
const MAX_QTY = 999;
const clampQty = (n: number) => Math.max(1, Math.min(MAX_QTY, Math.floor(n) || 1));

// The cart lives in localStorage; this small store caches it and notifies subscribers,
// including other tabs through the storage event.
const EMPTY: CartItem[] = [];
let cache: CartItem[] | null = null;
const listeners = new Set<() => void>();

function parse(raw: string | null): CartItem[] {
  try {
    const data = JSON.parse(raw ?? "[]");
    if (!Array.isArray(data)) return EMPTY;
    return data
      .filter((i) => i && typeof i.id === "string")
      .map((i) => ({ id: i.id, qty: clampQty(Number(i.qty)) }));
  } catch {
    return EMPTY;
  }
}

function getSnapshot(): CartItem[] {
  if (cache === null) cache = parse(localStorage.getItem(STORAGE_KEY));
  return cache;
}

function writeCart(update: (cur: CartItem[]) => CartItem[]) {
  cache = update(getSnapshot());
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return;
    cache = parse(e.newValue);
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
  const [lastAdded, setLastAdded] = useState<CartItem | null>(null);
  const [bump, setBump] = useState(0);

  const add = (id: string, qty = 1) => {
    writeCart((cur) => {
      const found = cur.find((i) => i.id === id);
      return found
        ? cur.map((i) => (i.id === id ? { ...i, qty: clampQty(i.qty + qty) } : i))
        : [...cur, { id, qty: clampQty(qty) }];
    });
    setBump((b) => b + 1);
    setLastAdded({ id, qty: clampQty(qty) });
  };
  const setQty = (id: string, qty: number) =>
    writeCart((cur) => cur.map((i) => (i.id === id ? { ...i, qty: clampQty(qty) } : i)));
  const remove = (id: string) => writeCart((cur) => cur.filter((i) => i.id !== id));
  const clear = () => writeCart(() => []);

  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        count,
        add,
        setQty,
        remove,
        clear,
        lastAdded,
        dismissAdded: () => setLastAdded(null),
        bump,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
