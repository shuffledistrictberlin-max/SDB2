"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart, type CartItem } from "./CartProvider";

type Props = {
  item: CartItem;
  label?: string;
  variant?: "lime" | "dark" | "ghost";
  block?: boolean;
  small?: boolean;
};

export default function AddToCart({ item, label = "In den Warenkorb", variant = "lime", block, small }: Props) {
  const { add, has } = useCart();
  const [added, setAdded] = useState(false);
  const inCart = has(item.kind, item.id);

  const handle = () => {
    add(item);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2600);
  };

  return (
    <div style={{ display: "grid", gap: 8, width: block ? "100%" : undefined }}>
      <button
        type="button"
        onClick={handle}
        className={`btn btn--${variant}${block ? " btn--block" : ""}${small ? " btn--sm" : ""}`}
      >
        {added ? "Hinzugefügt ✓" : inCart ? "Im Warenkorb ✓" : label}
      </button>
      {added && (
        <Link
          href="/warenkorb"
          style={{ fontSize: 12.5, fontWeight: 700, textDecoration: "underline" }}
        >
          Weiter zum Warenkorb →
        </Link>
      )}
    </div>
  );
}
