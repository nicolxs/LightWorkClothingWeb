"use client";

import { useState } from "react";
import Link from "next/link";
import { PrismicNextImage } from "@prismicio/next";
import { PrismicRichText } from "@prismicio/react";
import { useCart } from "@/context/CartContext";
import type { StoreProduct } from "@/types/store";
import { buildWhatsAppOrderUrl, formatPrice } from "@/utils/whatsapp";
import ProductCard from "@/components/ProductCard";

export default function ProductDetailClient({
  product,
  relatedProducts = [],
}: {
  product: StoreProduct;
  relatedProducts?: StoreProduct[];
}) {
  const sizes = product.sizes.length > 0 ? product.sizes : ["S", "M", "L", "XL"];
  const [selectedSize, setSelectedSize] = useState<string>(sizes[0] ?? "M");
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [added, setAdded] = useState(false);

  const { addItem, settings } = useCart();

  const images = [
    ...(product.image?.url || product.fallbackImageUrl
      ? [{ image: product.image, fallbackUrl: product.fallbackImageUrl ?? undefined }]
      : []),
    ...(product.galleryImages ?? []),
  ];

  const activeMedia = images[activeImageIndex] ?? images[0];
  const hasSale =
    product.isOnSale &&
    typeof product.salePrice === "number" &&
    typeof product.price === "number" &&
    product.salePrice < product.price;
  const finalPrice = hasSale ? product.salePrice : product.price;
  const primaryImageUrl = product.image?.url ?? product.fallbackImageUrl ?? null;

  const whatsAppOrderUrl = buildWhatsAppOrderUrl(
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
    if (!product.inStock) return;
    addItem({
      id: product.id,
      name: product.name,
      size: selectedSize,
      price: finalPrice,
      originalPrice: hasSale ? product.price : null,
      sku: product.sku,
      imageUrl: primaryImageUrl,
      imageAlt: product.image?.alt ?? product.name,
      uid: product.uid,
      quantity,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-neutral-500">
        <Link href="/" className="hover:text-neutral-950">
          Home
        </Link>
        <span>/</span>
        <Link href="/shop-page" className="hover:text-neutral-950">
          Shop
        </Link>
        <span>/</span>
        <span className="font-medium text-neutral-950">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
            {activeMedia?.image?.url ? (
              <PrismicNextImage
                field={activeMedia.image}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                fallbackAlt=""
              />
            ) : activeMedia?.fallbackUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={activeMedia.fallbackUrl}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-sm font-bold uppercase tracking-widest text-neutral-400">
                Lightwork Clothing
              </div>
            )}

            {hasSale && (
              <span className="absolute left-4 top-4 rounded bg-red-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Sale
              </span>
            )}
          </div>

          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {images.map((media, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative aspect-square overflow-hidden rounded-lg border-2 transition ${
                    activeImageIndex === idx
                      ? "border-neutral-950"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  {media.image?.url ? (
                    <PrismicNextImage
                      field={media.image}
                      fill
                      sizes="120px"
                      className="object-cover"
                      fallbackAlt=""
                    />
                  ) : media.fallbackUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={media.fallbackUrl}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info & WhatsApp Order Controls */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-red-600">
              {product.category}
            </span>
            {product.sku && (
              <span className="font-mono text-xs text-neutral-400">
                SKU: {product.sku}
              </span>
            )}
          </div>

          <h1 className="mt-2 text-3xl font-black uppercase tracking-tight text-neutral-950 sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-4 flex items-baseline gap-3">
            {finalPrice === null ? (
              <span className="text-lg font-medium text-neutral-600">
                Price available on WhatsApp
              </span>
            ) : hasSale ? (
              <>
                <span className="text-2xl font-bold text-red-600">
                  {formatPrice(finalPrice)}
                </span>
                <s className="text-base text-neutral-400">
                  {formatPrice(product.price as number)}
                </s>
              </>
            ) : (
              <span className="text-2xl font-bold text-neutral-950">
                {formatPrice(finalPrice)}
              </span>
            )}
          </div>

          <div className="mt-6 border-t border-neutral-200 pt-6 text-sm leading-relaxed text-neutral-600">
            {product.richDescription && product.richDescription.length > 0 ? (
              <PrismicRichText field={product.richDescription} />
            ) : product.description ? (
              <p>{product.description}</p>
            ) : (
              <p>
                Heavyweight streetwear construction crafted for durability and an
                effortless everyday silhouette.
              </p>
            )}
          </div>

          {/* Size Selector */}
          <div className="mt-8">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                Select Size
              </span>
              <span className="text-xs text-neutral-500">
                {product.inStock ? "In Stock" : "Currently Sold Out"}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-4 gap-2.5">
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  disabled={!product.inStock}
                  onClick={() => setSelectedSize(size)}
                  className={`min-h-12 rounded-md border text-sm font-bold uppercase transition ${
                    selectedSize === size
                      ? "border-neutral-950 bg-neutral-950 text-white"
                      : "border-neutral-300 bg-white text-neutral-900 hover:border-neutral-950"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-5 flex items-center gap-4">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-900">
              Quantity
            </span>
            <div className="inline-flex items-center rounded-md border border-neutral-300 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3.5 py-2 text-base font-medium hover:bg-neutral-100"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="min-w-10 text-center text-sm font-bold">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3.5 py-2 text-base font-medium hover:bg-neutral-100"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              disabled={!product.inStock}
              onClick={handleAddToBag}
              className="inline-flex min-h-12 flex-1 items-center justify-center rounded-md bg-neutral-950 px-6 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {!product.inStock
                ? "Sold Out"
                : added
                  ? "Added to Bag"
                  : "Add to Bag"}
            </button>

            {product.inStock && (
              <a
                href={whatsAppOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-md bg-emerald-600 px-6 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-700"
              >
                Order Direct via WhatsApp
              </a>
            )}
          </div>

          {/* WhatsApp No-Payment-Gateway Info */}
          <div className="mt-6 rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-xs leading-relaxed text-neutral-600">
            <p className="font-bold uppercase tracking-wider text-neutral-900">
              How payment &amp; delivery works
            </p>
            <p className="mt-1">
              We don&apos;t take card payments on the site. Send your bag or this
              piece directly to our WhatsApp to confirm stock and arrange{" "}
              <span className="font-semibold text-neutral-900">
                EFT, eWallet, or cash
              </span>{" "}
              plus local pickup or courier delivery.
            </p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 border-t border-neutral-200 pt-14">
          <h2 className="mb-8 text-2xl font-black uppercase tracking-tight text-neutral-950">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
