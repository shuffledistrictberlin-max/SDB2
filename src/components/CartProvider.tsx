"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type CartItem = {
  kind: "class" | "course";
  id: string;
  title: string;
  meta: string;
  priceCents: number;
  /** Zuzahlung vor Ort beim DNA (nur bei Kursen im DNA Club / DNA Art House). */
  surchargeCents?: number;
  /** Ticket aus dem Shop, auf das ein Termin verweist (z. B. "single-ticket"). */
  listingId?: string;
};

type CartContextValue = {
  items: CartItem[];
  ready: boolean;
  count: number;
  totalCents: number;
  add: (item: CartItem) => void;
  remove: (kind: CartItem["kind"], id: string) => void;
  has: (kind: CartItem["kind"], id: string) => boolean;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const KEY = "sd_cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* ignore broken storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, ready]);

  const add = useCallback((item: CartItem) => {
    setItems((prev) =>
      prev.some((i) => i.kind === item.kind && i.id === item.id) ? prev : [...prev, item],
    );
  }, []);

  const remove = useCallback((kind: CartItem["kind"], id: string) => {
    setItems((prev) => prev.filter((i) => !(i.kind === kind && i.id === id)));
  }, []);

  const has = useCallback(
    (kind: CartItem["kind"], id: string) => items.some((i) => i.kind === kind && i.id === id),
    [items],
  );

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({
      items,
      ready,
      count: items.length,
      totalCents: items.reduce((sum, i) => sum + i.priceCents, 0),
      add,
      remove,
      has,
      clear,
    }),
    [items, ready, add, remove, has, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart muss innerhalb von CartProvider verwendet werden");
  return ctx;
}
