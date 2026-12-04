"use client";

import { useMemo, useState } from "react";
import type { StoreProduct } from "@/types/store";
import ProductCard from "@/components/ProductCard";
import ProductQuickViewModal from "@/components/ProductQuickViewModal";

type SortOption = "featured" | "price-asc" | "price-desc";

export default function ShopCatalogClient({
  products,
  isBlackFriday = false,
  showFilters = true,
}: {
  products: StoreProduct[];
  isBlackFriday?: boolean;
  showFilters?: boolean;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [saleOnly, setSaleOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [quickViewProduct, setQuickViewProduct] = useState<StoreProduct | null>(
    null,
  );

  const categories = useMemo(() => {
    const unique = new Set<string>();
    products.forEach((p) => {
      if (p.category) unique.add(p.category);
    });
    return ["All", ...Array.from(unique)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (selectedCategory !== "All" && p.category !== selectedCategory) {
        return false;
      }
      if (saleOnly) {
        const saleActive = isBlackFriday || p.isOnSale;
        const hasSale =
          saleActive &&
          typeof p.salePrice === "number" &&
          typeof p.price === "number" &&
          p.salePrice < p.price;
        if (!hasSale) return false;
      }
      if (q) {
        const haystack = `${p.name} ${p.category} ${p.sku ?? ""}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "featured") return list;

    return [...list].sort((a, b) => {
      const priceA =
        (isBlackFriday || a.isOnSale) &&
        typeof a.salePrice === "number" &&
        typeof a.price === "number" &&
        a.salePrice < a.price
          ? a.salePrice
          : (a.price ?? Number.MAX_SAFE_INTEGER);
      const priceB =
        (isBlackFriday || b.isOnSale) &&
        typeof b.salePrice === "number" &&
        typeof b.price === "number" &&
        b.salePrice < b.price
          ? b.salePrice
          : (b.price ?? Number.MAX_SAFE_INTEGER);
      return sortBy === "price-asc" ? priceA - priceB : priceB - priceA;
    });
  }, [products, selectedCategory, saleOnly, searchQuery, sortBy, isBlackFriday]);

  return (
    <>
      {showFilters && (
        <div className="mb-8 flex flex-col gap-4 border-b border-neutral-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                  selectedCategory === cat
                    ? "bg-neutral-950 text-white"
                    : "border border-neutral-300 bg-white text-neutral-700 hover:border-neutral-950"
                }`}
              >
                {cat}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setSaleOnly((prev) => !prev)}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                saleOnly
                  ? "bg-red-600 text-white"
                  : "border border-neutral-300 bg-white text-neutral-700 hover:border-red-600 hover:text-red-600"
              }`}
            >
              On Sale
            </button>
          </div>

          {/* Search & Sort */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tees, hoodies, SKU..."
              aria-label="Search products"
              className="w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none sm:w-56"
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-neutral-800 focus:border-neutral-950 focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      )}

      {filteredProducts.length === 0 ? (
        <div className="rounded-lg border border-dashed border-neutral-300 bg-white px-6 py-16 text-center">
          <p className="text-base font-semibold text-neutral-900">
            No matching pieces found
          </p>
          <p className="mt-1 text-sm text-neutral-500">
            Try clearing your filters or searching another keyword.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSaleOnly(false);
              setSearchQuery("");
            }}
            className="mt-4 rounded-full bg-neutral-950 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isBlackFriday={isBlackFriday}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      )}

      <ProductQuickViewModal
        product={quickViewProduct}
        isBlackFriday={isBlackFriday}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
}
