import type { Metadata } from "next";
import { CheckoutView } from "./checkout-view";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Enter delivery details for your Kadai demo order.",
};

export default function CheckoutPage() {
  return <CheckoutView />;
}
