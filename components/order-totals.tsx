import { FREE_DELIVERY_FROM, formatPrice } from "@/lib/pricing";

export function OrderTotals({
  subtotal,
  delivery,
  total,
}: {
  subtotal: number;
  delivery: number;
  total: number;
}) {
  return (
    <>
      <dl className="grid grid-cols-[1fr_auto] gap-y-3 tabular-nums">
        <dt className="text-muted">Subtotal</dt>
        <dd className="text-right">{formatPrice(subtotal)}</dd>
        <dt className="text-muted">Delivery</dt>
        <dd className="text-right">{delivery === 0 ? "Free" : formatPrice(delivery)}</dd>
        <dt className="border-t border-line pt-3 font-semibold">Total</dt>
        <dd className="border-t border-line pt-3 text-right font-semibold">
          {formatPrice(total)}
        </dd>
      </dl>
      {delivery > 0 && (
        <p className="mt-3 text-sm text-muted">
          Add {formatPrice(FREE_DELIVERY_FROM - subtotal)} more for free delivery.
        </p>
      )}
    </>
  );
}
