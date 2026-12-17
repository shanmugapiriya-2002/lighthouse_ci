"use client";

import Link from "next/link";
import { useLayoutEffect, useState, type ComponentProps, type SubmitEvent } from "react";
import { EmptyCart } from "@/components/empty-cart";
import { OrderTotals } from "@/components/order-totals";
import { clearCart, useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/pricing";

type PlacedOrder = { name: string; total: number };

export function CheckoutView() {
  const { ready, lines, subtotal, delivery, total } = useCart();
  const [placed, setPlaced] = useState<PlacedOrder | null>(null);

  // Next.js keeps this page's state after navigating away, so drop the
  // confirmation on leave. Otherwise it would cover the next checkout.
  useLayoutEffect(() => () => setPlaced(null), []);

  // Demo only: nothing is sent anywhere. Connect a real order API here.
  function placeOrder(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = String(new FormData(event.currentTarget).get("name")).trim();
    setPlaced({ name, total });
    clearCart();
    window.scrollTo(0, 0);
  }

  if (placed) {
    return (
      <div role="status">
        <h1 className="text-3xl font-bold tracking-tight">Demo order placed</h1>
        <p className="mt-4 max-w-prose text-muted">
          Thank you, {placed.name}. Your total was {formatPrice(placed.total)}. This is a
          demo shop, so nothing will be charged or delivered.
        </p>
        <Link
          href="/#products"
          className="mt-6 inline-flex h-12 items-center rounded-md bg-accent px-6 font-semibold text-white hover:bg-accent-strong"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Checkout</h1>
      {!ready ? (
        <p className="mt-8 text-muted">Loading your cart…</p>
      ) : lines.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <form onSubmit={placeOrder} className="grid max-w-xl gap-5 sm:grid-cols-2">
            <h2 className="text-lg font-semibold sm:col-span-2">Delivery details</h2>
            <Field label="Full name" name="name" autoComplete="name" pattern=".*\S.*" title="Enter your name" wide />
            <Field
              label="Mobile number"
              name="phone"
              type="tel"
              autoComplete="tel-national"
              inputMode="numeric"
              pattern="[6-9][0-9]{9}"
              title="Enter a 10-digit Indian mobile number"
              hint="10 digits, without +91"
              wide
            />
            <Field label="Address" name="address" autoComplete="street-address" pattern=".*\S.*" title="Enter your address" wide />
            <Field label="City" name="city" autoComplete="address-level2" pattern=".*\S.*" title="Enter your city" />
            <Field
              label="PIN code"
              name="pincode"
              autoComplete="postal-code"
              inputMode="numeric"
              pattern="[1-9][0-9]{5}"
              title="Enter a 6-digit PIN code"
            />
            <p className="text-sm text-muted sm:col-span-2">
              Payment is cash on delivery. This is a demo, so your details stay in this
              browser tab and are not sent or saved.
            </p>
            <button
              type="submit"
              className="h-12 rounded-md bg-accent px-6 font-semibold text-white hover:bg-accent-strong sm:col-span-2"
            >
              Place demo order
            </button>
          </form>
          <section aria-labelledby="order" className="rounded-lg border border-line p-6">
            <h2 id="order" className="mb-4 text-lg font-semibold">
              Your order
            </h2>
            <ul className="mb-5 space-y-2 text-sm">
              {lines.map(({ product, quantity }) => (
                <li key={product.slug} className="flex justify-between gap-4">
                  <span>
                    {product.name} × {quantity}
                  </span>
                  <span className="tabular-nums">{formatPrice(product.price * quantity)}</span>
                </li>
              ))}
            </ul>
            <OrderTotals subtotal={subtotal} delivery={delivery} total={total} />
            <Link href="/cart" className="mt-4 inline-flex py-2 font-medium text-accent underline">
              Edit cart
            </Link>
          </section>
        </div>
      )}
    </>
  );
}

function Field({
  label,
  name,
  hint,
  wide = false,
  ...input
}: { label: string; name: string; hint?: string; wide?: boolean } & ComponentProps<"input">) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        required
        aria-describedby={hint ? `${name}-hint` : undefined}
        className="mt-1.5 h-12 w-full rounded-md border border-[#94808b] bg-white px-3"
        {...input}
      />
      {hint && (
        <p id={`${name}-hint`} className="mt-1 text-sm text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}
