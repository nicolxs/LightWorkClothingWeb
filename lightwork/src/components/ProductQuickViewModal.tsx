"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PrismicNextImage } from "@prismicio/next";
import { useCart } from "@/context/CartContext";
import type { StoreProduct } from "@/types/store";
import { buildWhatsAppOrderUrl, formatPrice } from "@/utils/whatsapp";

function QuickViewContent({
  product,
  isBlackFriday,
  onClose,
}: {
  product: StoreProduct;
  isBlackFriday: boolean;
  onClose: () => void;
}) {
  const sizes = product.sizes.length > 0 ? product.sizes : ["S", "M", "L", "XL"];
  const [selectedSize, setSelectedSize] = useState<string>(sizes[0] ?? "M");
  const [quantity, setQuantity] = useState(1);
  const { addItem, settings } = useCart();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const saleActive = isBlackFriday || product.isOnSale;
  const hasSale =
    saleActive &&
    typeof product.salePrice === "number" &&
    typeof product.price === "number" &&
    product.salePrice < product.price;
  const finalPrice = hasSale ? product.salePrice : product.price;
  const imageUrl = product.image?.url ?? product.fallbackImageUrl ?? null;

  const orderUrl = buildWhatsAppOrderUrl(
    {
      name: product.name,
      size: selectedSize,
      price: finalPrice,
      originalPrice: hasSale ? product.price : null,
      sku: product.sku,
      quantity,
    },
    settings.whatsappNumber,
  );

  const handleAddToBag = () => {
    addItem({
      id: product.id,
      name: product.name,
      size: selectedSize,
      price: finalPrice,
      originalPrice: hasSale ? product.price : null,
      sku: product.sku,
      imageUrl,
      imageAlt: product.image?.alt ?? product.name,
      uid: product.uid,
      quantity,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close quick view"
        className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
      />

      <div className="relative z-10 grid w-full max-w-3xl overflow-hidden rounded-xl bg-white shadow-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 rounded-full bg-white/90 p-2 text-neutral-800 shadow hover:bg-neutral-100"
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

        <div className="relative aspect-[4/5] bg-neutral-100">
          {product.image?.url ? (
            <PrismicNextImage
              field={product.image}
              fill
              sizes="(min-width: 768px) 384px, 100vw"
              className="object-cover"
              fallbackAlt=""
            />
          ) : imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageUrl}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          ) : null}
        </div>

        <div className="flex flex-col p-6">
          <p className="text-xs font-bold uppercase tracking-widest text-neutral-400">
            {product.category}
            {product.sku ? ` • ${product.sku}` : ""}
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-neutral-950">
            {product.name}
          </h2>

          <div className="mt-2 flex items-baseline gap-2">
            {finalPrice === null ? (
              <span className="text-base text-neutral-500">Ask for price</span>
            ) : hasSale ? (
              <>
                <span className="text-xl font-bold text-red-600">
                  {formatPrice(finalPrice)}
                </span>
                <s className="text-sm text-neutral-400">
                  {formatPrice(product.price as number)}
                </s>
              </>
            ) : (
              <span className="text-xl font-bold text-neutral-950">
                {formatPrice(finalPrice)}
              </span>
            )}
          </div>

          {product.description && (
            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              {product.description}
            </p>
          )}

          <div className="mt-6">
            <span className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
              Select Size
            </span>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-h-10 rounded border text-xs font-bold uppercase transition ${
                    selectedSize === size
                      ? "border-neutral-950 bg-neutral-950 text-white"
                      : "border-neutral-300 text-neutral-800 hover:border-neutral-950"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-700">
              Qty
            </span>
            <div className="inline-flex items-center rounded border border-neutral-300">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-1.5 text-sm font-medium hover:bg-neutral-100"
              >
                −
              </button>
              <span className="min-w-8 text-center text-sm font-semibold">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3 py-1.5 text-sm font-medium hover:bg-neutral-100"
              >
                +
              </button>
            </div>
          </div>

          <div className="mt-auto flex flex-col gap-2.5 pt-6">
            <button
              type="button"
              disabled={!product.inStock}
              onClick={handleAddToBag}
              className="w-full rounded-md bg-neutral-950 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-neutral-800 disabled:opacity-40"
            >
              {product.inStock ? "Add to Bag" : "Sold Out"}
            </button>
            {product.inStock && (
              <a
                href={orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-md bg-emerald-600 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-700"
              >
                Order Now on WhatsApp
              </a>
            )}
            {product.uid && (
              <Link
                href={`/product/${product.uid}`}
                onClick={onClose}
                className="mt-1 text-center text-xs font-semibold uppercase tracking-wider text-neutral-500 underline underline-offset-4 hover:text-neutral-950"
              >
                View Full Details
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductQuickViewModal({
  product,
  isBlackFriday = false,
  onClose,
}: {
  product: StoreProduct | null;
  isBlackFriday?: boolean;
  onClose: () => void;
}) {
  if (!product) return null;
  return (
    <QuickViewContent
      key={product.id}
      product={product}
      isBlackFriday={isBlackFriday}
      onClose={onClose}
    />
  );
}
