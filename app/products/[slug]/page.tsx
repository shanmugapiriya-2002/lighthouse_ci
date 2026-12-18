import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductArt } from "@/components/product-art";
import { QuantityControl } from "@/components/quantity-control";
import { formatPrice } from "@/lib/pricing";
import { getProduct, products } from "@/lib/products";

type Props = PageProps<"/products/[slug]">;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return { title: "Product not found" };
  return { title: product.name, description: product.description };
}

export default function ProductPage({ params }: Props) {
  return (
    <>
      <Link href="/#products" className="inline-flex py-2 font-medium text-accent underline">
        All products
      </Link>
      {/* Reading params inside Suspense keeps the rest of the page in the shared prefetch. */}
      <Suspense fallback={<ProductSkeleton />}>
        <ProductDetails params={params} />
      </Suspense>
    </>
  );
}

async function ProductDetails({ params }: Pick<Props, "params">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  return (
    <article className="mt-4 grid gap-8 md:grid-cols-2 md:gap-14">
      <ProductArt product={product} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-square w-full rounded-lg" />
      <div className="md:py-6">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{product.name}</h1>
        <p className="mt-3 text-2xl font-semibold tabular-nums">{formatPrice(product.price)}</p>
        <p className="mt-6 max-w-prose leading-7">{product.description}</p>
        <ul className="mt-6 mb-8 list-disc space-y-1.5 pl-5 text-muted">
          {product.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
        <QuantityControl key={product.slug} slug={product.slug} name={product.name} />
      </div>
    </article>
  );
}

function ProductSkeleton() {
  return (
    <div role="status" className="mt-4 grid gap-8 md:grid-cols-2 md:gap-14">
      <span className="sr-only">Loading product</span>
      <div className="aspect-square w-full rounded-lg bg-accent-soft" />
      <div className="md:py-6">
        <div className="h-10 w-2/3 rounded bg-accent-soft" />
        <div className="mt-3 h-8 w-24 rounded bg-accent-soft" />
        <div className="mt-6 h-28 rounded bg-accent-soft" />
      </div>
    </div>
  );
}
