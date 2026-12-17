import Link from "next/link";
import { ProductArt } from "@/components/product-art";
import { ProductGrid } from "@/components/product-grid";
import { FREE_DELIVERY_FROM, formatPrice } from "@/lib/pricing";
import { products } from "@/lib/products";

const featured = ["brass-davara-set", "handloom-towel", "palm-leaf-basket", "brass-oil-lamp"];

export default function Home() {
  return (
    <>
      <section className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Brass, clay and cotton for everyday use
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted">
            Simple things from South Indian homes, made to be used daily. Delivery
            is free from {formatPrice(FREE_DELIVERY_FROM)}.
          </p>
          <Link
            href="#products"
            className="mt-8 inline-flex h-12 items-center rounded-md bg-accent px-6 font-semibold text-white hover:bg-accent-strong"
          >
            Browse products
          </Link>
        </div>
        <div className="grid grid-cols-2 overflow-hidden rounded-lg">
          {products
            .filter((product) => featured.includes(product.slug))
            .map((product) => (
              <ProductArt key={product.slug} product={product} className="aspect-4/3 w-full" />
            ))}
        </div>
      </section>

      <section id="products" className="scroll-mt-6 pt-16 sm:pt-20">
        <h2 className="mb-5 text-2xl font-bold">Products</h2>
        <ProductGrid products={products} />
      </section>
    </>
  );
}
