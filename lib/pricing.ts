import { getProduct, type Product } from "./products";

export const FREE_DELIVERY_FROM = 999;
export const DELIVERY_FEE = 60;

/** Product slug to quantity. */
export type CartItems = Record<string, number>;
export type CartLine = { product: Product; quantity: number };

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number): string {
  return rupees.format(amount);
}

export function summarizeCart(items: CartItems) {
  const lines: CartLine[] = [];
  for (const [slug, quantity] of Object.entries(items)) {
    const product = getProduct(slug);
    if (product) lines.push({ product, quantity });
  }
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce(
    (sum, line) => sum + line.product.price * line.quantity,
    0,
  );
  const delivery =
    count === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  return { lines, count, subtotal, delivery, total: subtotal + delivery };
}
