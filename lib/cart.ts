"use client";

import { useSyncExternalStore } from "react";
import { summarizeCart, type CartItems } from "./pricing";
import { getProduct } from "./products";

const STORAGE_KEY = "kadai-cart";
export const MAX_QUANTITY = 10;

const EMPTY: CartItems = {};
const listeners = new Set<() => void>();
let items: CartItems | null = null;

/** Saved carts can be stale or hand-edited, so keep only valid entries. */
function parse(raw: string | null): CartItems {
  if (!raw) return EMPTY;
  try {
    const saved: unknown = JSON.parse(raw);
    if (typeof saved !== "object" || saved === null) return EMPTY;
    return Object.fromEntries(
      Object.entries(saved).filter(
        ([slug, quantity]) =>
          getProduct(slug) !== undefined &&
          Number.isInteger(quantity) &&
          quantity > 0 &&
          quantity <= MAX_QUANTITY,
      ),
    );
  } catch {
    return EMPTY;
  }
}

function read(): CartItems {
  if (items === null) {
    try {
      items = parse(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      items = EMPTY;
    }
  }
  return items;
}

function write(next: CartItems) {
  items = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage can be blocked or full; the cart still works until reload.
  }
  listeners.forEach((listener) => listener());
}

function onStorage(event: StorageEvent) {
  // A null key means another tab cleared all storage.
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  items = parse(event.newValue);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("storage", onStorage);
      // Re-read next time, since changes in other tabs are no longer seen.
      items = null;
    }
  };
}

export function setQuantity(slug: string, quantity: number) {
  const next = { ...read() };
  if (quantity <= 0) delete next[slug];
  else next[slug] = Math.min(quantity, MAX_QUANTITY);
  write(next);
}

export function clearCart() {
  write(EMPTY);
}

/** `ready` is false on the server and during hydration, before the saved cart is known. */
export function useCart() {
  const current = useSyncExternalStore(subscribe, read, () => null);
  return {
    ready: current !== null,
    items: current ?? EMPTY,
    ...summarizeCart(current ?? EMPTY),
  };
}
