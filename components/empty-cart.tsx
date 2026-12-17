import Link from "next/link";

export function EmptyCart() {
  return (
    <div className="mt-8">
      <p className="text-muted">Your cart is empty.</p>
      <Link
        href="/#products"
        className="mt-6 inline-flex h-12 items-center rounded-md bg-accent px-6 font-semibold text-white hover:bg-accent-strong"
      >
        Browse products
      </Link>
    </div>
  );
}
