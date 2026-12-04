"use client";

import { useMemo, useState } from "react";
import { PrismicNextImage } from "@prismicio/next";
import type { GalleryPhoto } from "@/types/store";

export default function GalleryClient({ photos }: { photos: GalleryPhoto[] }) {
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  const tags = useMemo(() => {
    const unique = new Set<string>();
    photos.forEach((p) => {
      if (p.tag) unique.add(p.tag);
    });
    return ["All", ...Array.from(unique)];
  }, [photos]);

  const filtered = useMemo(() => {
    if (selectedTag === "All") return photos;
    return photos.filter((p) => p.tag === selectedTag);
  }, [photos, selectedTag]);

  return (
    <>
      {tags.length > 1 && (
        <div className="mb-8 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                selectedTag === tag
                  ? "bg-neutral-950 text-white"
                  : "border border-neutral-300 bg-white text-neutral-700 hover:border-neutral-950"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActivePhoto(photo)}
            className="group relative aspect-[4/5] overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 text-left"
          >
            {photo.image?.url ? (
              <PrismicNextImage
                field={photo.image}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                fallbackAlt=""
              />
            ) : photo.fallbackUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photo.fallbackUrl}
                alt={photo.caption}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : null}

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-3.5">
              {photo.tag && (
                <span className="mb-1 inline-block rounded bg-red-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  {photo.tag}
                </span>
              )}
              <p className="text-xs font-medium text-white line-clamp-2">
                {photo.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />
          <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-xl bg-neutral-950 text-white shadow-2xl">
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close"
              className="absolute right-3 top-3 z-20 rounded-full bg-black/70 p-2 text-white hover:bg-black"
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
            <div className="relative aspect-[4/5] max-h-[75vh] w-full bg-neutral-900">
              {activePhoto.image?.url ? (
                <PrismicNextImage
                  field={activePhoto.image}
                  fill
                  sizes="672px"
                  className="object-contain"
                  fallbackAlt=""
                />
              ) : activePhoto.fallbackUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activePhoto.fallbackUrl}
                  alt={activePhoto.caption}
                  className="h-full w-full object-contain"
                />
              ) : null}
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-neutral-800 px-5 py-4">
              <p className="text-sm font-medium text-neutral-100">
                {activePhoto.caption}
              </p>
              {activePhoto.tag && (
                <span className="rounded bg-neutral-800 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-neutral-300">
                  {activePhoto.tag}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
