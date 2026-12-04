import type { Content } from "@prismicio/client";
import { PrismicRichText, type SliceComponentProps } from "@prismicio/react";
import ShopCatalogClient from "@/components/ShopCatalogClient";
import { mapCatalogueItem } from "@/lib/store-defaults";

export type ProductCatalogueProps =
  SliceComponentProps<Content.ProductCatalogueSlice>;

const ProductCatalogue = ({ slice }: ProductCatalogueProps) => {
  const isBlackFriday = Boolean(slice.primary.is_black_friday);
  const products = slice.items.map((item, index) =>
    mapCatalogueItem(item, index, isBlackFriday),
  );

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8"
    >
      <header className="mx-auto mb-8 max-w-2xl text-center md:mb-12">
        {slice.primary.title && slice.primary.title.length > 0 ? (
          <PrismicRichText
            field={slice.primary.title}
            components={{
              heading1: ({ children }) => (
                <h2 className="text-3xl font-black uppercase tracking-tight text-neutral-950 sm:text-4xl">
                  {children}
                </h2>
              ),
              heading2: ({ children }) => (
                <h2 className="text-3xl font-black uppercase tracking-tight text-neutral-950 sm:text-4xl">
                  {children}
                </h2>
              ),
            }}
          />
        ) : (
          <h2 className="text-3xl font-black uppercase tracking-tight text-neutral-950 sm:text-4xl">
            Featured Pieces
          </h2>
        )}

        {slice.primary.subtitle && slice.primary.subtitle.length > 0 && (
          <PrismicRichText
            field={slice.primary.subtitle}
            components={{
              paragraph: ({ children }) => (
                <p className="mt-3 text-base text-neutral-600 sm:text-lg">
                  {children}
                </p>
              ),
            }}
          />
        )}
      </header>

      <ShopCatalogClient
        products={products}
        isBlackFriday={isBlackFriday}
        showFilters={products.length > 4}
      />
    </section>
  );
};

export default ProductCatalogue;
