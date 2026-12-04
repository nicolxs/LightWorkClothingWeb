import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SliceZone } from "@prismicio/react";
import { getPreviewRef } from "@prismicio/next";
import { components } from "@/slices";
import { FALLBACK_GALLERY_PHOTOS, getGalleryPage } from "@/lib/store-data";
import GalleryClient from "@/components/GalleryClient";
import type { GalleryPhoto } from "@/types/store";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Lightwork Clothing lookbook, studio shoots, and community fits.",
};

async function GalleryContent() {
  const ref = await getPreviewRef();
  const page = await getGalleryPage(ref);
  const data = page?.data;

  const photos: GalleryPhoto[] =
    data?.photos && data.photos.length > 0
      ? data.photos.map((item, idx) => ({
          id: `gallery-${idx}`,
          image: item.image ?? null,
          caption: item.caption || `Look ${idx + 1}`,
          tag: item.tag || "Lookbook",
        }))
      : FALLBACK_GALLERY_PHOTOS;

  return (
    <div>
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-12 sm:flex-row sm:items-end sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-red-600">
              Visual Archive
            </p>
            <h1 className="mt-1 text-4xl font-black uppercase tracking-tight text-neutral-950 sm:text-5xl">
              {data?.headline || "Lookbook & Gallery"}
            </h1>
            <p className="mt-3 max-w-xl text-sm text-neutral-600 sm:text-base">
              {data?.subtitle ||
                "Studio studies, seasonal drops, and how our community wears Lightwork."}
            </p>
          </div>
          <Link
            href="/shop-page"
            className="inline-flex min-h-11 items-center justify-center self-start rounded-full bg-neutral-950 px-6 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-neutral-800"
          >
            Shop Featured Pieces
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <GalleryClient photos={photos} />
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
          Loading gallery...
        </div>
      }
    >
      <GalleryContent />
    </Suspense>
  );
}
