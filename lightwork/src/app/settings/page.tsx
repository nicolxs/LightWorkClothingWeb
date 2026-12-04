import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getPreviewRef } from "@prismicio/next";
import { getSiteSettings } from "@/lib/store-data";

export const metadata: Metadata = {
  title: "Store Info",
  description: "Lightwork Clothing store settings and ordering information.",
};

async function SettingsContent() {
  const ref = await getPreviewRef();
  const settings = await getSiteSettings(ref);

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-widest text-red-600">
        Store Info
      </p>
      <h1 className="mt-1 text-3xl font-black uppercase tracking-tight text-neutral-950">
        {settings.siteName}
      </h1>
      <p className="mt-2 text-sm text-neutral-600">{settings.tagline}</p>

      <dl className="mt-8 divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white">
        <div className="grid grid-cols-3 gap-4 px-5 py-4 text-sm">
          <dt className="font-semibold text-neutral-500">WhatsApp Orders</dt>
          <dd className="col-span-2 font-mono text-neutral-950">
            +{settings.whatsappNumber}
          </dd>
        </div>
        <div className="grid grid-cols-3 gap-4 px-5 py-4 text-sm">
          <dt className="font-semibold text-neutral-500">Location</dt>
          <dd className="col-span-2 text-neutral-950">{settings.location}</dd>
        </div>
        <div className="grid grid-cols-3 gap-4 px-5 py-4 text-sm">
          <dt className="font-semibold text-neutral-500">Email</dt>
          <dd className="col-span-2 text-neutral-950">{settings.email}</dd>
        </div>
        <div className="grid grid-cols-3 gap-4 px-5 py-4 text-sm">
          <dt className="font-semibold text-neutral-500">Payment Methods</dt>
          <dd className="col-span-2 text-neutral-950">
            Arranged on WhatsApp (EFT / eWallet / Cash)
          </dd>
        </div>
      </dl>

      <div className="mt-8">
        <Link
          href="/shop-page"
          className="inline-flex rounded-full bg-neutral-950 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-neutral-800"
        >
          Back to Shop
        </Link>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-14 text-sm text-neutral-500">
          Loading store info...
        </div>
      }
    >
      <SettingsContent />
    </Suspense>
  );
}
