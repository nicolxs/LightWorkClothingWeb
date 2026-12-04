"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { SiteSettings } from "@/types/store";
import { DEFAULT_SETTINGS } from "@/lib/store-defaults";

export interface CartItem {
  key: string;
  id: string;
  name: string;
  size: string;
  price: number | null;
  originalPrice?: number | null;
  sku?: string | null;
  imageUrl?: string | null;
  imageAlt?: string;
  uid?: string | null;
  quantity: number;
}

interface AddToCartInput {
  id: string;
  name: string;
  size: string;
  price: number | null;
  originalPrice?: number | null;
  sku?: string | null;
  imageUrl?: string | null;
  imageAlt?: string;
  uid?: string | null;
  quantity?: number;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  totalItems: number;
  subtotal: number;
  hasUnpricedItems: boolean;
  settings: SiteSettings;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (item: AddToCartInput, options?: { openDrawer?: boolean }) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "lightwork_bag_v1";
const CART_CHANGE_EVENT = "lightwork-cart-change";
const EMPTY_ITEMS: CartItem[] = [];

let cachedRaw: string | null = null;
let cachedParsed: CartItem[] = EMPTY_ITEMS;

function readStoredCart(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_ITEMS;
      return EMPTY_ITEMS;
    }
    const parsed = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed) ? parsed : EMPTY_ITEMS;
    return cachedParsed;
  } catch {
    return EMPTY_ITEMS;
  }
}

function writeStoredCart(nextItems: CartItem[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(nextItems);
    cachedRaw = raw;
    cachedParsed = nextItems;
    window.localStorage.setItem(STORAGE_KEY, raw);
    window.dispatchEvent(new Event(CART_CHANGE_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

function subscribeToCart(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CART_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CART_CHANGE_EVENT, callback);
  };
}

function getServerCartSnapshot(): CartItem[] {
  return EMPTY_ITEMS;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({
  children,
  settings = DEFAULT_SETTINGS,
}: {
  children: React.ReactNode;
  settings?: SiteSettings;
}) {
  const items = useSyncExternalStore(
    subscribeToCart,
    readStoredCart,
    getServerCartSnapshot,
  );
  const [isOpen, setIsOpen] = useState(false);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen((prev) => !prev), []);

  const addItem = useCallback(
    (input: AddToCartInput, options?: { openDrawer?: boolean }) => {
      const qty = Math.max(1, input.quantity ?? 1);
      const key = `${input.id}__${input.size}`;
      const prev = readStoredCart();
      const existingIndex = prev.findIndex((i) => i.key === key);

      const next =
        existingIndex >= 0
          ? prev.map((entry, idx) =>
              idx === existingIndex
                ? { ...entry, quantity: entry.quantity + qty }
                : entry,
            )
          : [
              ...prev,
              {
                key,
                id: input.id,
                name: input.name,
                size: input.size,
                price: input.price,
                originalPrice: input.originalPrice ?? null,
                sku: input.sku ?? null,
                imageUrl: input.imageUrl ?? null,
                imageAlt: input.imageAlt ?? input.name,
                uid: input.uid ?? null,
                quantity: qty,
              },
            ];

      writeStoredCart(next);
      if (options?.openDrawer !== false) {
        setIsOpen(true);
      }
    },
    [],
  );

  const removeItem = useCallback((key: string) => {
    const prev = readStoredCart();
    writeStoredCart(prev.filter((item) => item.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    const prev = readStoredCart();
    if (quantity <= 0) {
      writeStoredCart(prev.filter((item) => item.key !== key));
      return;
    }
    writeStoredCart(
      prev.map((item) => (item.key === key ? { ...item, quantity } : item)),
    );
  }, []);

  const clearCart = useCallback(() => {
    writeStoredCart([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) =>
          typeof item.price === "number" ? sum + item.price * item.quantity : sum,
        0,
      ),
    [items],
  );

  const hasUnpricedItems = useMemo(
    () => items.some((item) => typeof item.price !== "number"),
    [items],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isOpen,
      totalItems,
      subtotal,
      hasUnpricedItems,
      settings,
      openCart,
      closeCart,
      toggleCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [
      items,
      isOpen,
      totalItems,
      subtotal,
      hasUnpricedItems,
      settings,
      openCart,
      closeCart,
      toggleCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
