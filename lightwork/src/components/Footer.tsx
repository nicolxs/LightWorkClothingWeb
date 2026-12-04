import Link from "next/link";
import type { SiteSettings } from "@/types/store";
import { buildWhatsAppUrl } from "@/utils/whatsapp";

export default function Footer({
  settings,
  year,
}: {
  settings: SiteSettings;
  year: number;
}) {
  const whatsAppUrl = buildWhatsAppUrl(
    `Hi ${settings.siteName}, I'd like to ask about an order.`,
    settings.whatsappNumber,
  );

  return (
    <footer className="border-t border-neutral-800 bg-neutral-950 text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <Link
              href="/"
              className="text-2xl font-black uppercase tracking-tighter text-white"
            >
              Lightwork<span className="text-red-600">.</span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-400">
              {settings.tagline}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900 px-3.5 py-1.5 text-xs text-neutral-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Direct WhatsApp Ordering • EFT / eWallet / Cash
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/shop-page" className="transition hover:text-white">
                  Shop All
                </Link>
              </li>
              <li>
                <Link href="/our-story" className="transition hover:text-white">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="transition hover:text-white">
                  Lookbook Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Contact &amp; Delivery
                </Link>
              </li>
            </ul>
          </div>

          {/* WhatsApp & Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              Order &amp; Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
              <li>{settings.location}</li>
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="transition hover:text-white"
                >
                  {settings.email}
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-500"
                >
                  Message on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-neutral-800 pt-8 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {settings.siteName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {settings.instagramUrl && (
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                Instagram
              </a>
            )}
            {settings.tiktokUrl && (
              <a
                href={settings.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                TikTok
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
