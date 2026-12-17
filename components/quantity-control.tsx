"use client";

import { useState } from "react";
import { MAX_QUANTITY, setQuantity, useCart } from "@/lib/cart";

const stepButton =
  "grid size-11 place-items-center text-xl leading-none hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-40";

/** Shows "Add to cart" until the product is in the cart, then a quantity stepper. */
export function QuantityControl({ slug, name }: { slug: string; name: string }) {
  const { items } = useCart();
  // The two states swap elements, so move focus along once the user has clicked.
  const [touched, setTouched] = useState(false);
  const quantity = items[slug] ?? 0;

  function change(next: number) {
    setTouched(true);
    setQuantity(slug, next);
  }

  if (quantity === 0) {
    return (
      <button
        key="add"
        type="button"
        autoFocus={touched}
        onClick={() => change(1)}
        className="h-11 rounded-md bg-accent px-4 text-sm font-semibold whitespace-nowrap text-white hover:bg-accent-strong"
      >
        Add to cart<span className="sr-only">: {name}</span>
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label={`Quantity of ${name}`}
      className="inline-flex items-center overflow-hidden rounded-md border border-line bg-white"
    >
      <button
        type="button"
        aria-label={quantity === 1 ? `Remove ${name}` : `Decrease ${name}`}
        onClick={() => change(quantity - 1)}
        className={stepButton}
      >
        −
      </button>
      <span className="w-7 text-center text-sm font-semibold tabular-nums">
        {quantity}
      </span>
      <button
        type="button"
        autoFocus={touched}
        aria-label={`Increase ${name}`}
        disabled={quantity >= MAX_QUANTITY}
        onClick={() => change(quantity + 1)}
        className={stepButton}
      >
        +
      </button>
    </div>
  );
}
