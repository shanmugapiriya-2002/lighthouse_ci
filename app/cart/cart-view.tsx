"use client";

import Link from "next/link";
import { EmptyCart } from "@/components/empty-cart";
import { OrderTotals } from "@/components/order-totals";
import { ProductArt } from "@/components/product-art";
import { QuantityControl } from "@/components/quantity-control";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/pricing";

export function CartView() {
  const { ready, lines, subtotal, delivery, total } = useCart();

  if (!ready) return <p className="mt-8 text-muted">Loading your cart…</p>;
  if (lines.length === 0) return <EmptyCart />;

  return (
    <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1fr_20rem] lg:gap-16">
      <ul className="divide-y divide-line border-y border-line">
        {lines.map(({ product, quantity }) => (
          <li key={product.slug} className="flex gap-4 py-5">
            <ProductArt product={product} sizes="96px" className="size-20 shrink-0 rounded-md sm:size-24" />
            <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-6 gap-y-3">
              <div className="min-w-40 flex-1">
                <Link
                  href={`/products/${product.slug}`}
                  className="font-semibold hover:text-accent hover:underline"
                >
                  {product.name}
                </Link>
                <p className="mt-1 text-sm text-muted tabular-nums">
                  {formatPrice(product.price)} each
                </p>
              </div>
              <QuantityControl slug={product.slug} name={product.name} />
              <p className="w-20 text-right font-semibold tabular-nums">
                {formatPrice(product.price * quantity)}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <section aria-labelledby="summary" className="rounded-lg border border-line p-6">
        <h2 id="summary" className="mb-4 text-lg font-semibold">
          Order summary
        </h2>
        <OrderTotals subtotal={subtotal} delivery={delivery} total={total} />
        <Link
          href="/checkout"
          className="mt-6 flex h-12 items-center justify-center rounded-md bg-accent font-semibold text-white hover:bg-accent-strong"
        >
          Go to checkout
        </Link>
      </section>
    </div>
  );
}
