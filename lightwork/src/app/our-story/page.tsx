import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PrismicNextImage, getPreviewRef } from "@prismicio/next";
import { PrismicRichText, SliceZone } from "@prismicio/react";
import { components } from "@/slices";
import { getOurStoryPage } from "@/lib/store-data";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "The philosophy, fabrics, and everyday craft behind Lightwork Clothing.",
};

const DEFAULT_PILLARS = [
  {
    title: "Heavyweight Construction",
    description:
      "We prioritize substantial GSM cottons and structured fleece that hold their shape wash after wash.",
  },
  {
    title: "Small-Batch Drops",
    description:
      "Every release is produced in focused runs so quality stays high and nothing feels disposable.",
  },
  {
    title: "Personal WhatsApp Service",
    description:
      "No faceless automated checkout. You talk straight to us for sizing advice, delivery updates, and payment.",
  },
];

async function OurStoryContent() {
  const ref = await getPreviewRef();
  const page = await getOurStoryPage(ref);
  const data = page?.data;

  const pillars =
    data?.pillars && data.pillars.length > 0 ? data.pillars : DEFAULT_PILLARS;

  return (
    <div>
      {/* Header & Lead */}
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-red-600">
                {data?.eyebrow || "About Lightwork Clothing"}
              </p>
              <h1 className="mt-2 text-4xl font-black uppercase leading-tight tracking-tight text-neutral-950 sm:text-5xl">
                {data?.headline || "Crafted For Everyday Movement."}
              </h1>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-neutral-600">
                {data?.lead && data.lead.length > 0 ? (
                  <PrismicRichText field={data.lead} />
                ) : (
                  <p>
                    Lightwork Clothing started with a simple goal: make clean,
                    durable streetwear staples you reach for every single day —
                    and keep the buying experience personal through direct
                    WhatsApp ordering.
                  </p>
                )}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/shop-page"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-neutral-950 px-6 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-neutral-800"
                >
                  Explore the Shop
                </Link>
                <WhatsAppButton
                  label="Chat With Us"
                  message="Hi Lightwork Clothing! I'd love to learn more about your pieces."
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-emerald-600 px-6 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-700"
                />
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-neutral-200 bg-neutral-950">
              {data?.hero_image?.url ? (
                <PrismicNextImage
                  field={data.hero_image}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                  fallbackAlt=""
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src="/placeholders/story-studio.svg"
                  alt="Lightwork Clothing studio"
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Story Body */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-5 text-base leading-relaxed text-neutral-700">
          {data?.story_body && data.story_body.length > 0 ? (
            <PrismicRichText
              field={data.story_body}
              components={{
                heading2: ({ children }) => (
                  <h2 className="pt-4 text-2xl font-black uppercase tracking-tight text-neutral-950">
                    {children}
                  </h2>
                ),
                heading3: ({ children }) => (
                  <h3 className="pt-2 text-lg font-bold text-neutral-950">
                    {children}
                  </h3>
                ),
              }}
            />
          ) : (
            <>
              <h2 className="text-2xl font-black uppercase tracking-tight text-neutral-950">
                Why We Sell Direct on WhatsApp
              </h2>
              <p>
                Shopping locally shouldn&apos;t feel complicated or require
                entering card details online when you prefer paying by EFT,
                eWallet, or cash on collection. By connecting our catalogue
                directly to WhatsApp, every order starts a quick, transparent
                chat where we confirm your size, share real-time availability,
                and arrange delivery or pickup right away.
              </p>
              <p>
                Whether you&apos;re picking up a single heavyweight tee or
                putting together a full fit in your bag, Lightwork keeps things
                direct, honest, and easy.
              </p>
            </>
          )}
        </div>
      </section>

      {/* Brand Pillars */}
      <section className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black uppercase tracking-tight text-neutral-950">
            What We Stand For
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-neutral-200 bg-neutral-50 p-6"
              >
                <span className="font-mono text-xs font-bold text-red-600">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-lg font-bold text-neutral-950">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {data?.slices && data.slices.length > 0 && (
        <SliceZone slices={data.slices} components={components} />
      )}
    </div>
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-neutral-500">
          Loading story...
        </div>
      }
    >
      <OurStoryContent />
    </Suspense>
  );
}
