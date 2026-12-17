import type { Metadata } from "next";
import { CartView } from "./cart-view";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review the items in your Kadai cart.",
};

export default function CartPage() {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Cart</h1>
      <CartView />
    </>
  );
}
