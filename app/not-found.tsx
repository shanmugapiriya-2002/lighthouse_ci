import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-4 text-muted">
        This page doesn&apos;t exist, or the product is no longer sold.
      </p>
      <Link
        href="/#products"
        className="mt-6 inline-flex h-12 items-center rounded-md bg-accent px-6 font-semibold text-white hover:bg-accent-strong"
      >
        Browse products
      </Link>
    </>
  );
}
