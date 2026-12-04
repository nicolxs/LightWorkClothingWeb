import { Suspense } from "react";
import type { Metadata } from "next";
import { PrismicRichText, SliceZone } from "@prismicio/react";
import { getPreviewRef } from "@prismicio/next";
import { components } from "@/slices";
import { getContactPage, getSiteSettings } from "@/lib/store-data";
import { FALLBACK_WHATSAPP_DISPLAY } from "@/utils/whatsapp";
import ContactFormClient from "@/components/ContactFormClient";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Lightwork Clothing on WhatsApp for orders, sizing advice, delivery, and pickup details.",
};

const FAQS = [
  {
    q: "How do I pay for my order?",
    a: "We do not process card payments on this website. When you send your bag or item to WhatsApp, we confirm availability and share our EFT / eWallet / cash-on-pickup options.",
  },
  {
    q: "How does delivery or pickup work?",
    a: "Local pickup and courier delivery can be arranged directly in your WhatsApp order chat once your items and area are confirmed.",
  },
  {
    q: "Can I ask about sizing before ordering?",
    a: "Yes! Use the WhatsApp message form on this page or tap Chat on WhatsApp in the menu and tell us your height/fit preference.",
  },
];

async function ContactContent() {
  const ref = await getPreviewRef();
  const [page, settings] = await Promise.all([
    getContactPage(ref),
    getSiteSettings(ref),
  ]);
  const data = page?.data;

  return (
    <div>
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-red-600">
            Direct Support
          </p>
          <h1 className="mt-1 text-4xl font-black uppercase tracking-tight text-neutral-950 sm:text-5xl">
            {data?.headline || "Contact & Orders"}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-neutral-600 sm:text-base">
            {data?.subtitle ||
              "Got a question about sizing, stock, or delivery? Message us directly on WhatsApp for the fastest response."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Contact Details & Delivery Info */}
          <div className="space-y-6">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
                Fastest Channel
              </p>
              <h2 className="mt-1 text-2xl font-black uppercase tracking-tight text-neutral-950">
                Order &amp; Chat on WhatsApp
              </h2>
              <p className="mt-2 text-sm text-emerald-950/80">
                Number:{" "}
                <span className="font-mono font-semibold">
                  {data?.whatsapp_display || FALLBACK_WHATSAPP_DISPLAY}
                </span>
              </p>
              <div className="mt-5">
                <WhatsAppButton
                  label="Start WhatsApp Chat"
                  message={`Hi ${settings.siteName}, I have a question about an order.`}
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-emerald-600 px-6 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-700"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-neutral-200 bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Location / Pickup
                </p>
                <p className="mt-1.5 text-sm font-semibold text-neutral-950">
                  {data?.location || settings.location}
                </p>
              </div>
              <div className="rounded-lg border border-neutral-200 bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Hours
                </p>
                <p className="mt-1.5 text-sm font-semibold text-neutral-950">
                  {data?.business_hours || "Mon – Sat: 09:00 – 18:00"}
                </p>
              </div>
              <div className="rounded-lg border border-neutral-200 bg-white p-5 sm:col-span-2">
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Email
                </p>
                <a
                  href={`mailto:${data?.email || settings.email}`}
                  className="mt-1.5 inline-block text-sm font-semibold text-neutral-950 hover:text-red-600"
                >
                  {data?.email || settings.email}
                </a>
              </div>
            </div>

            <div className="rounded-lg border border-neutral-200 bg-white p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-950">
                Payment &amp; Delivery Info
              </h3>
              <div className="mt-2 space-y-2 text-sm leading-relaxed text-neutral-600">
                {data?.delivery_note && data.delivery_note.length > 0 ? (
                  <PrismicRichText field={data.delivery_note} />
                ) : (
                  <p>
                    Orders are confirmed on WhatsApp before payment. Once we
                    confirm your size is ready, you can pay via EFT, eWallet, or
                    cash on collection, and choose local pickup or delivery.
                  </p>
                )}
              </div>
            </div>

            {/* FAQs */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-950">
                Frequently Asked Questions
              </h3>
              {FAQS.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-lg border border-neutral-200 bg-white p-4"
                >
                  <p className="text-sm font-bold text-neutral-950">{faq.q}</p>
                  <p className="mt-1 text-sm text-neutral-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive WhatsApp Inquiry Builder */}
          <div>
            <ContactFormClient />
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
          Loading contact info...
        </div>
      }
    >
      <ContactContent />
    </Suspense>
  );
}
