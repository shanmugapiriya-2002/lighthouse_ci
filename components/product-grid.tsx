"use client";

import Link from "next/link";
import { useState } from "react";
import { formatPrice } from "@/lib/pricing";
import { categories, type Category, type Product } from "@/lib/products";
import { ProductArt } from "./product-art";
import { QuantityControl } from "./quantity-control";

const filters = ["All", ...categories] as const;

export function ProductGrid({ products }: { products: Product[] }) {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const visible =
    filter === "All"
      ? products
      : products.filter((product) => product.category === filter);

  return (
    <>
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className="h-11 rounded-md border border-line px-4 text-sm font-medium hover:border-accent aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
          >
            {name}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((product) => (
          <li key={product.slug} className="flex flex-col">
            <Link href={`/products/${product.slug}`} className="group block">
              <ProductArt product={product} className="aspect-square w-full rounded-lg" />
              <h3 className="mt-4 font-semibold group-hover:text-accent group-hover:underline">
                {product.name}
              </h3>
            </Link>
            <p className="mt-1 mb-4 text-sm text-muted">{product.summary}</p>
            <div className="mt-auto flex min-h-11 items-center justify-between gap-3">
              <p className="font-semibold tabular-nums">{formatPrice(product.price)}</p>
              <QuantityControl slug={product.slug} name={product.name} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
