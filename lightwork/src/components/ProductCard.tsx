"use client";

import { useState } from "react";
import Link from "next/link";
import { PrismicNextImage } from "@prismicio/next";
import { useCart } from "@/context/CartContext";
import type { StoreProduct } from "@/types/store";
import { buildWhatsAppOrderUrl, formatPrice } from "@/utils/whatsapp";

interface ProductCardProps {
  product: StoreProduct;
  isBlackFriday?: boolean;
  onQuickView?: (product: StoreProduct) => void;
}

export default function ProductCard({
  product,
  isBlackFriday = false,
  onQuickView,
}: ProductCardProps) {
  const sizes = product.sizes.length > 0 ? product.sizes : ["S", "M", "L", "XL"];
  const [selectedSize, setSelectedSize] = useState<string | null>(
    sizes.length === 1 ? sizes[0] : null,
  );
  const [addedFlash, setAddedFlash] = useState(false);

  const { addItem, settings } = useCart();

  const saleActive = isBlackFriday || product.isOnSale;
  const hasSale =
    saleActive &&
    typeof product.salePrice === "number" &&
    typeof product.price === "number" &&
    product.salePrice < product.price;

  const finalPrice: number | null = hasSale ? product.salePrice : product.price;
  const imageUrl = product.image?.url ?? product.fallbackImageUrl ?? null;

  const quickOrderUrl = selectedSize
    ? buildWhatsAppOrderUrl(
        {
          name: product.name,
          size: selectedSize,
          price: finalPrice,
          originalPrice: hasSale ? product.price : null,
          sku: product.sku,
        },
        settings.whatsappNumber,
      )
    : null;

  const handleAddToBag = () => {
    if (!selectedSize || !product.inStock) return;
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
    });
    setAddedFlash(true);
    window.setTimeout(() => setAddedFlash(false), 1200);
  };

  const mediaContent = (
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-100">
      {product.image?.url ? (
        <PrismicNextImage
          field={product.image}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
          fallbackAlt=""
        />
      ) : imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-neutral-900 text-xs font-bold uppercase tracking-widest text-neutral-500">
          Lightwork
        </div>
      )}

      {/* Top Badges */}
      <div className="absolute left-2.5 top-2.5 flex flex-wrap gap-1.5">
        {!product.inStock ? (
          <span className="rounded bg-neutral-900/90 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            Sold Out
          </span>
        ) : hasSale ? (
          <span className="rounded bg-red-600 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            {isBlackFriday ? "Black Friday" : "Sale"}
          </span>
        ) : product.badge ? (
          <span className="rounded bg-neutral-950/90 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            {product.badge}
          </span>
        ) : null}
      </div>

      {onQuickView && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onQuickView(product);
          }}
          className="absolute bottom-2.5 right-2.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-neutral-950 opacity-0 shadow-sm transition group-hover:opacity-100 focus:opacity-100"
        >
          Quick View
        </button>
      )}
    </div>
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white transition hover:border-neutral-400">
      {product.uid ? (
        <Link href={`/product/${product.uid}`} className="block">
          {mediaContent}
        </Link>
      ) : onQuickView ? (
        <div
          role="button"
          tabIndex={0}
          onClick={() => onQuickView(product)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onQuickView(product);
            }
          }}
          className="cursor-pointer"
        >
          {mediaContent}
        </div>
      ) : (
        mediaContent
      )}

      <div className="flex flex-1 flex-col gap-3 p-3.5 sm:p-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400">
            {product.category}
          </p>
          <h3 className="mt-0.5 text-sm font-semibold text-neutral-950 sm:text-base">
            {product.uid ? (
              <Link
                href={`/product/${product.uid}`}
                className="transition hover:text-red-600"
              >
                {product.name}
              </Link>
            ) : (
              product.name
            )}
          </h3>

          <p className="mt-1 flex flex-wrap items-baseline gap-x-2 text-sm">
            {finalPrice === null ? (
              <span className="text-neutral-500">Ask for price</span>
            ) : hasSale ? (
              <>
                <span className="font-bold text-red-600">
                  <span className="sr-only">Sale price: </span>
                  {formatPrice(finalPrice)}
                </span>
                <s className="text-xs text-neutral-400">
                  <span className="sr-only">Original price: </span>
                  {formatPrice(product.price as number)}
                </s>
              </>
            ) : (
              <span className="font-bold text-neutral-950">
                {formatPrice(finalPrice)}
              </span>
            )}
          </p>
        </div>

        {/* Size Selector */}
        <div
          role="radiogroup"
          aria-label={`Select a size for ${product.name}`}
          className={`grid gap-1.5 ${
            sizes.length === 1 ? "grid-cols-1" : "grid-cols-4"
          }`}
        >
          {sizes.map((size) => {
            const isSelected = size === selectedSize;
            return (
              <button
                key={size}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={!product.inStock}
                onClick={() => setSelectedSize(size)}
                className={`min-h-9 rounded border text-xs font-semibold uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 disabled:opacity-40 ${
                  isSelected
                    ? "border-neutral-950 bg-neutral-950 text-white"
                    : "border-neutral-300 bg-white text-neutral-800 hover:border-neutral-950"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>

        {/* Actions: Add to Bag + Quick WhatsApp Order */}
        <div className="mt-auto flex flex-col gap-2 pt-1">
          <button
            type="button"
            disabled={!selectedSize || !product.inStock}
            onClick={handleAddToBag}
            className={`inline-flex min-h-10 w-full items-center justify-center rounded px-3 text-xs font-bold uppercase tracking-wider transition ${
              !product.inStock
                ? "cursor-not-allowed bg-neutral-200 text-neutral-500"
                : !selectedSize
                  ? "cursor-not-allowed bg-neutral-200 text-neutral-500"
                  : addedFlash
                    ? "bg-emerald-600 text-white"
                    : "bg-neutral-950 text-white hover:bg-neutral-800"
            }`}
          >
            {!product.inStock
              ? "Sold Out"
              : !selectedSize
                ? "Select a size"
                : addedFlash
                  ? "Added to Bag"
                  : "Add to Bag"}
          </button>

          {quickOrderUrl && product.inStock && (
            <a
              href={quickOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded border border-emerald-600/30 bg-emerald-50 px-3 text-[11px] font-bold uppercase tracking-wider text-emerald-800 transition hover:bg-emerald-600 hover:text-white"
            >
              Quick Order on WhatsApp
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
