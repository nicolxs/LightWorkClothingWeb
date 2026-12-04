import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Pick Your Pieces & Size",
    description:
      "Browse the collection, select your size, and add pieces to your bag or click Quick Order.",
  },
  {
    number: "02",
    title: "Send Order to WhatsApp",
    description:
      "Your bag automatically builds a clean WhatsApp message with item names, sizes, SKUs, and total.",
  },
  {
    number: "03",
    title: "Confirm & Pay Your Way",
    description:
      "No online card checkout needed. Confirm availability and arrange EFT, eWallet, or cash directly with us.",
  },
];

export default function HowWhatsAppWorks({
  showShopCta = false,
}: {
  showShopCta?: boolean;
}) {
  return (
    <section className="border-y border-neutral-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-red-600">
              Simple Checkout
            </p>
            <h2 className="mt-1 text-2xl font-black uppercase tracking-tight text-neutral-950 sm:text-3xl">
              How Ordering Works
            </h2>
          </div>
          {showShopCta && (
            <Link
              href="/shop-page"
              className="text-xs font-bold uppercase tracking-wider text-neutral-950 underline underline-offset-4 hover:text-red-600"
            >
              Go to Shop →
            </Link>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-lg border border-neutral-200 bg-neutral-50 p-6"
            >
              <span className="font-mono text-xs font-bold text-red-600">
                STEP {step.number}
              </span>
              <h3 className="mt-2 text-base font-bold text-neutral-950">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
