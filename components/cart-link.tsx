"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export function CartLink() {
  const { count } = useCart();
  return (
    <>
      <Link
        href="/cart"
        className="inline-flex h-11 items-center gap-2 rounded-md px-3 font-medium hover:bg-accent-soft"
      >
        Cart
        <span
          className={`min-w-6 rounded-full px-1.5 py-0.5 text-center text-xs font-semibold tabular-nums ${
            count > 0 ? "bg-accent text-white" : "bg-line text-ink"
          }`}
        >
          {count}
        </span>
      </Link>
      <span role="status" className="sr-only">
        {count > 0 ? `${count} in cart` : ""}
      </span>
    </>
  );
}
