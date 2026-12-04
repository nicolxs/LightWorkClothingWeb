import { Suspense } from "react";
import type { Metadata } from "next";
import { SliceZone } from "@prismicio/react";
import { getPreviewRef } from "@prismicio/next";
import { components } from "@/slices";
import {
  FALLBACK_PRODUCTS,
  getAllProductDocuments,
  getShopPage,
  mapProductDocument,
} from "@/lib/store-data";
import ShopCatalogClient from "@/components/ShopCatalogClient";
import HowWhatsAppWorks from "@/components/HowWhatsAppWorks";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse Lightwork Clothing tees, hoodies, bottoms, and caps. Add to your bag and complete your order on WhatsApp.",
};

async function ShopContent() {
  const ref = await getPreviewRef();
  const [shopPage, productDocs] = await Promise.all([
    getShopPage(ref),
    getAllProductDocuments(ref),
  ]);

  const slices = shopPage?.data.slices ?? [];
  const hasCatalogueSlice = slices.some(
    (s) => s.slice_type === "product_catalogue",
  );
  const isBlackFriday = Boolean(shopPage?.data.is_black_friday);

  const products =
    productDocs.length > 0
      ? productDocs.map(mapProductDocument)
      : !hasCatalogueSlice
        ? FALLBACK_PRODUCTS
        : [];

  return (
    <div>
      {/* Shop Page Header */}
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-red-600">
                {isBlackFriday ? "Black Friday Event Active" : "Collection"}
              </p>
              <h1 className="mt-1 text-4xl font-black uppercase tracking-tight text-neutral-950 sm:text-5xl">
                {shopPage?.data.headline || "Shop All Pieces"}
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-neutral-600 sm:text-base">
                {shopPage?.data.subtitle ||
                  "Select your size, add items to your bag, and send your order directly to WhatsApp — no card checkout required."}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-900">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              Pay via EFT, eWallet, or Cash on WhatsApp
            </div>
          </div>
        </div>
      </section>

      {/* Prismic Slices on Shop Page */}
      {slices.length > 0 && <SliceZone slices={slices} components={components} />}

      {/* Product Documents / Fallback Grid */}
      {products.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <ShopCatalogClient
            products={products}
            isBlackFriday={isBlackFriday}
            showFilters={true}
          />
        </section>
      )}

      <HowWhatsAppWorks />
    </div>
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-neutral-500">
          Loading collection...
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
