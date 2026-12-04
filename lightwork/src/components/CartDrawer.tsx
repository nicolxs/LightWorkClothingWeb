"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import {
  buildWhatsAppCartCheckoutUrl,
  formatPrice,
} from "@/utils/whatsapp";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    totalItems,
    subtotal,
    hasUnpricedItems,
    settings,
    closeCart,
    removeItem,
    updateQuantity,
    clearCart,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [fulfillment, setFulfillment] = useState<"delivery" | "pickup">("delivery");
  const [deliveryNote, setDeliveryNote] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const checkoutUrl = buildWhatsAppCartCheckoutUrl(
    {
      items: items.map((item) => ({
        name: item.name,
        size: item.size,
        price: item.price,
        originalPrice: item.originalPrice,
        sku: item.sku,
        quantity: item.quantity,
      })),
      customerName,
      fulfillment,
      deliveryNote,
    },
    settings.whatsappNumber,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close shopping bag"
        onClick={closeCart}
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
          <div>
            <h2 className="text-base font-bold uppercase tracking-wider text-neutral-950">
              Your Bag ({totalItems})
            </h2>
            <p className="text-xs text-neutral-500">
              Checkout sends your order straight to WhatsApp
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="rounded-full p-2 text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-950"
            aria-label="Close bag"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Body */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-neutral-100 text-neutral-500">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.6}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z"
                />
              </svg>
            </div>
            <h3 className="text-base font-semibold text-neutral-950">
              Your bag is empty
            </h3>
            <p className="mt-1 max-w-xs text-sm text-neutral-500">
              Pick your pieces and sizes from the shop to build your WhatsApp order.
            </p>
            <Link
              href="/shop-page"
              onClick={closeCart}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-neutral-950 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-neutral-800"
            >
              Browse Shop
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-4 border-b border-neutral-100 pb-4"
                >
                  <div className="h-24 w-20 shrink-0 overflow-hidden rounded-md border border-neutral-200 bg-neutral-100">
                    {item.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.imageUrl}
                        alt={item.imageAlt ?? item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[10px] font-bold uppercase text-neutral-400">
                        LW
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-neutral-950">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-neutral-500">
                          Size: <span className="font-medium text-neutral-800">{item.size}</span>
                          {item.sku ? ` • ${item.sku}` : ""}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="text-xs text-neutral-400 transition hover:text-red-600"
                        aria-label={`Remove ${item.name}`}
                      >
                        Remove
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="inline-flex items-center rounded border border-neutral-300">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
                        >
                          −
                        </button>
                        <span className="min-w-7 text-center text-xs font-semibold text-neutral-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="px-2.5 py-1 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-right text-sm font-semibold text-neutral-950">
                        {typeof item.price === "number"
                          ? formatPrice(item.price * item.quantity)
                          : "Ask on WhatsApp"}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Order Details before opening WhatsApp */}
              <div className="space-y-3 rounded-lg border border-neutral-200 bg-neutral-50 p-3.5">
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                  Delivery / Pickup Details (Optional)
                </p>

                <div>
                  <label
                    htmlFor="bag-customer-name"
                    className="mb-1 block text-xs font-medium text-neutral-600"
                  >
                    Your Name
                  </label>
                  <input
                    id="bag-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Tangi Shilongo"
                    className="w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFulfillment("delivery")}
                    className={`rounded border px-3 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                      fulfillment === "delivery"
                        ? "border-neutral-950 bg-neutral-950 text-white"
                        : "border-neutral-300 bg-white text-neutral-700 hover:border-neutral-900"
                    }`}
                  >
                    Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment("pickup")}
                    className={`rounded border px-3 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                      fulfillment === "pickup"
                        ? "border-neutral-950 bg-neutral-950 text-white"
                        : "border-neutral-300 bg-white text-neutral-700 hover:border-neutral-900"
                    }`}
                  >
                    Local Pickup
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="bag-delivery-note"
                    className="mb-1 block text-xs font-medium text-neutral-600"
                  >
                    {fulfillment === "delivery"
                      ? "Area / Delivery Address"
                      : "Preferred Pickup Time / Note"}
                  </label>
                  <input
                    id="bag-delivery-note"
                    type="text"
                    value={deliveryNote}
                    onChange={(e) => setDeliveryNote(e.target.value)}
                    placeholder={
                      fulfillment === "delivery"
                        ? "e.g. Klein Windhoek / Swakopmund"
                        : "e.g. Saturday afternoon"
                    }
                    className="w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-neutral-200 bg-white px-5 py-4">
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="font-medium text-neutral-600">
                  Estimated Subtotal
                </span>
                <span className="text-lg font-bold text-neutral-950">
                  {subtotal > 0 ? formatPrice(subtotal) : "Quote on WhatsApp"}
                  {hasUnpricedItems && subtotal > 0 ? "+" : ""}
                </span>
              </div>

              <div className="mb-3 rounded-md bg-emerald-50 px-3 py-2 text-xs text-emerald-900">
                No online payment required. Confirm stock and pay via{" "}
                <span className="font-semibold">EFT, eWallet, or Cash</span>{" "}
                directly with us on WhatsApp.
              </div>

              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-md bg-emerald-600 px-4 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-emerald-700"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
                Complete Order on WhatsApp
              </a>

              <button
                type="button"
                onClick={clearCart}
                className="mt-2.5 w-full py-1.5 text-center text-xs font-medium text-neutral-500 transition hover:text-neutral-900"
              >
                Clear bag
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
