import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SliceZone } from "@prismicio/react";
import { getPreviewRef } from "@prismicio/next";
import { components } from "@/slices";
import {
  FALLBACK_PRODUCTS,
  getAllProductDocuments,
  getProductByUid,
  mapProductDocument,
} from "@/lib/store-data";
import ProductDetailClient from "@/components/ProductDetailClient";

export async function generateStaticParams() {
  const pages = await getAllProductDocuments();
  if (pages.length > 0) {
    return pages.map((page) => ({ uid: page.uid }));
  }
  return FALLBACK_PRODUCTS.filter((p) => p.uid).map((p) => ({
    uid: p.uid as string,
  }));
}

async function ProductContent({ uid }: { uid: string }) {
  const ref = await getPreviewRef();
  const [doc, allDocs] = await Promise.all([
    getProductByUid(uid, ref),
    getAllProductDocuments(ref),
  ]);

  if (doc) {
    const product = mapProductDocument(doc);
    const related = allDocs
      .filter((d) => d.uid !== uid)
      .slice(0, 4)
      .map(mapProductDocument);

    return (
      <>
        <ProductDetailClient product={product} relatedProducts={related} />
        {doc.data.slices.length > 0 && (
          <SliceZone slices={doc.data.slices} components={components} />
        )}
      </>
    );
  }

  // Allow fallback starter product pages when Prismic has no products published yet
  if (allDocs.length === 0) {
    const fallback = FALLBACK_PRODUCTS.find((p) => p.uid === uid);
    if (fallback) {
      const related = FALLBACK_PRODUCTS.filter((p) => p.uid !== uid);
      return (
        <ProductDetailClient product={fallback} relatedProducts={related} />
      );
    }
  }

  notFound();
}

export default async function Page({ params }: PageProps<"/product/[uid]">) {
  const { uid } = await params;

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-neutral-500">
          Loading product...
        </div>
      }
    >
      <ProductContent uid={uid} />
    </Suspense>
  );
}
