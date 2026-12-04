import { FC } from "react";
import Link from "next/link";
import type { Content } from "@prismicio/client";
import { PrismicNextImage } from "@prismicio/next";
import { PrismicRichText, type SliceComponentProps } from "@prismicio/react";
import WhatsAppButton from "@/components/WhatsAppButton";

export type HeroSectionProps = SliceComponentProps<Content.HeroSectionSlice>;

const HeroSection: FC<HeroSectionProps> = ({ slice }) => {
  const {
    eyebrow,
    heroimage,
    heading,
    subtext,
    cta_label,
    cta_link,
    secondary_cta_label,
  } = slice.primary;

  const hasPrismicImage = Boolean(heroimage?.url);
  const primaryHref = cta_link?.trim() || "/shop-page";
  const primaryText = cta_label?.trim() || "Shop Collection";
  const secondaryText = secondary_cta_label?.trim() || "Order on WhatsApp";

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative overflow-hidden bg-neutral-950 text-white"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        {hasPrismicImage ? (
          <PrismicNextImage
            field={heroimage}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55"
            fallbackAlt=""
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/placeholders/hero-streetwear.svg"
            alt="Lightwork Clothing streetwear"
            className="h-full w-full object-cover opacity-80"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-neutral-950/30" />
      </div>

      <div className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-end px-4 py-16 sm:px-6 sm:py-24 lg:min-h-[620px] lg:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-neutral-100 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
            {eyebrow?.trim() || "Lightwork Clothing • Direct WhatsApp Store"}
          </p>

          <div className="mt-5">
            {heading && heading.length > 0 ? (
              <PrismicRichText
                field={heading}
                components={{
                  heading1: ({ children }) => (
                    <h1 className="text-4xl font-black uppercase leading-[0.98] tracking-tight text-white sm:text-6xl">
                      {children}
                    </h1>
                  ),
                }}
              />
            ) : (
              <h1 className="text-4xl font-black uppercase leading-[0.98] tracking-tight text-white sm:text-6xl">
                Built For Everyday Movement<span className="text-red-600">.</span>
              </h1>
            )}
          </div>

          <div className="mt-4 max-w-xl text-base text-neutral-300 sm:text-lg">
            {subtext && subtext.length > 0 ? (
              <PrismicRichText
                field={subtext}
                components={{
                  heading3: ({ children }) => (
                    <p className="text-base leading-relaxed text-neutral-200 sm:text-lg">
                      {children}
                    </p>
                  ),
                  paragraph: ({ children }) => (
                    <p className="text-base leading-relaxed text-neutral-200 sm:text-lg">
                      {children}
                    </p>
                  ),
                }}
              />
            ) : (
              <p className="text-base leading-relaxed text-neutral-200 sm:text-lg">
                Heavyweight essentials and clean silhouettes. Select your pieces
                online and send your order straight to our WhatsApp — no card
                checkout required.
              </p>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={primaryHref}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 text-xs font-bold uppercase tracking-wider text-neutral-950 transition hover:bg-neutral-200"
            >
              {primaryText}
            </Link>
            <WhatsAppButton
              label={secondaryText}
              message="Hi Lightwork Clothing! I'd like to see what's currently in stock."
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-emerald-600 px-7 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
