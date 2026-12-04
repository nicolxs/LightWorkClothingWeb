import Link from "next/link";
import { SliceZone } from "@prismicio/react";
import { components } from "@/slices";
import {
  FALLBACK_GALLERY_PHOTOS,
  FALLBACK_PRODUCTS,
  getAllProductDocuments,
  getGalleryPage,
  getHomePage,
  getShopPage,
  mapCatalogueItem,
  mapProductDocument,
} from "@/lib/store-data";
import ShopCatalogClient from "@/components/ShopCatalogClient";
import HowWhatsAppWorks from "@/components/HowWhatsAppWorks";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { StoreProduct } from "@/types/store";

export default async function HomeView({ previewRef }: { previewRef?: string }) {
  const [homePage, shopPage, productDocs, galleryPage] = await Promise.all([
    getHomePage(previewRef),
    getShopPage(previewRef),
    getAllProductDocuments(previewRef),
    getGalleryPage(previewRef),
  ]);

  const homeSlices = homePage?.data.slices ?? [];
  const hasHeroSlice = homeSlices.some((s) => s.slice_type === "hero_section");
  const hasCatalogueSlice = homeSlices.some(
    (s) => s.slice_type === "product_catalogue",
  );

  // Build featured products if Home Page doesn't already include a ProductCatalogue slice
  let featuredProducts: StoreProduct[] = [];
  let isBlackFriday = Boolean(shopPage?.data.is_black_friday);

  if (!hasCatalogueSlice) {
    if (productDocs.length > 0) {
      featuredProducts = productDocs.slice(0, 4).map(mapProductDocument);
    } else if (shopPage?.data.slices) {
      const catSlice = shopPage.data.slices.find(
        (s) => s.slice_type === "product_catalogue",
      );
      if (catSlice && catSlice.slice_type === "product_catalogue") {
        isBlackFriday = Boolean(catSlice.primary.is_black_friday);
        featuredProducts = catSlice.items
          .slice(0, 4)
          .map((item, idx) => mapCatalogueItem(item, idx, isBlackFriday));
      }
    }

    if (featuredProducts.length === 0) {
      featuredProducts = FALLBACK_PRODUCTS;
    }
  }

  const galleryPhotos =
    galleryPage?.data.photos && galleryPage.data.photos.length > 0
      ? galleryPage.data.photos.slice(0, 4).map((p, idx) => ({
          id: `g-${idx}`,
          url: p.image?.url ?? FALLBACK_GALLERY_PHOTOS[idx % 4].fallbackUrl,
          caption: p.caption ?? "Lightwork Lookbook",
        }))
      : FALLBACK_GALLERY_PHOTOS.map((p) => ({
          id: p.id,
          url: p.fallbackUrl,
          caption: p.caption,
        }));

  return (
    <div>
      {/* Prismic Slices on Home Page */}
      {homeSlices.length > 0 && (
        <SliceZone slices={homeSlices} components={components} />
      )}

      {/* Default Hero if Home Page has no HeroSection slice yet */}
      {!hasHeroSlice && (
        <section className="relative overflow-hidden bg-neutral-950 text-white">
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/placeholders/hero-streetwear.svg"
              alt="Lightwork Clothing collection"
              className="h-full w-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-neutral-950/20" />
          </div>

          <div className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-end px-4 py-16 sm:px-6 sm:py-24 lg:min-h-[620px] lg:px-8">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-neutral-100 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                Lightwork Clothing • Direct WhatsApp Ordering
              </p>

              <h1 className="mt-5 text-4xl font-black uppercase leading-[0.98] tracking-tight text-white sm:text-6xl">
                Built For Everyday Movement<span className="text-red-600">.</span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
                Clean, heavyweight streetwear essentials. Browse our pieces, pick
                your size, and complete your order directly on WhatsApp — no card
                details required.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/shop-page"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 text-xs font-bold uppercase tracking-wider text-neutral-950 transition hover:bg-neutral-200"
                >
                  Shop Collection
                </Link>
                <WhatsAppButton
                  label="Chat on WhatsApp"
                  message="Hi Lightwork Clothing! I'd like to see what sizes and pieces are available."
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-emerald-600 px-7 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-500"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Featured Collection if Home Page doesn't already render ProductCatalogue */}
      {!hasCatalogueSlice && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-red-600">
                Latest Drop
              </p>
              <h2 className="mt-1 text-3xl font-black uppercase tracking-tight text-neutral-950 sm:text-4xl">
                Featured Pieces
              </h2>
            </div>
            <Link
              href="/shop-page"
              className="text-xs font-bold uppercase tracking-wider text-neutral-950 underline underline-offset-4 hover:text-red-600"
            >
              View All Products →
            </Link>
          </div>

          <ShopCatalogClient
            products={featuredProducts}
            isBlackFriday={isBlackFriday}
            showFilters={false}
          />
        </section>
      )}

      {/* How WhatsApp Ordering Works */}
      <HowWhatsAppWorks showShopCta />

      {/* Brand Story Split */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid items-center gap-8 overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 text-white lg:grid-cols-2">
          <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/placeholders/story-studio.svg"
              alt="Lightwork Clothing brand story"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-8 sm:p-12">
            <p className="text-xs font-bold uppercase tracking-widest text-red-500">
              Our Philosophy
            </p>
            <h2 className="mt-2 text-3xl font-black uppercase tracking-tight sm:text-4xl">
              Effortless Fit. Honest Craft.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
              Lightwork Clothing was built around one idea: heavyweight everyday
              uniforms with sharp proportions and zero friction. Every drop is
              produced in small runs and ordered directly through a real
              conversation on WhatsApp.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/our-story"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-6 text-xs font-bold uppercase tracking-wider text-neutral-950 transition hover:bg-neutral-200"
              >
                Read Our Story
              </Link>
              <Link
                href="/gallery"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-neutral-700 px-6 text-xs font-bold uppercase tracking-wider text-white transition hover:border-white"
              >
                Explore Lookbook
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lookbook Preview */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-red-600">
              Lookbook
            </p>
            <h2 className="mt-1 text-2xl font-black uppercase tracking-tight text-neutral-950 sm:text-3xl">
              In The Frame
            </h2>
          </div>
          <Link
            href="/gallery"
            className="text-xs font-bold uppercase tracking-wider text-neutral-950 underline underline-offset-4 hover:text-red-600"
          >
            Open Gallery →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {galleryPhotos.map((photo) => (
            <Link
              key={photo.id}
              href="/gallery"
              className="group relative aspect-[4/5] overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100"
            >
              {photo.url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3">
                <p className="text-xs font-medium text-white line-clamp-1">
                  {photo.caption}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
