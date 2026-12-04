import type { Metadata } from "next";
import "./globals.css";
import { PrismicPreview } from "@prismicio/next";
import Header from "@/components/header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { CartProvider } from "@/context/CartContext";
import { getCurrentYear, getSiteSettings } from "@/lib/store-data";
import { repositoryName } from "@/prismicio";

export const metadata: Metadata = {
  title: {
    default: "Lightwork Clothing | Minimalist Streetwear",
    template: "%s | Lightwork Clothing",
  },
  description:
    "Minimalist streetwear designed for everyday movement. Browse the collection and order directly via WhatsApp.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, year] = await Promise.all([
    getSiteSettings(),
    getCurrentYear(),
  ]);

  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-neutral-50 text-neutral-950">
        <CartProvider settings={settings}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer settings={settings} year={year} />
          <CartDrawer />
        </CartProvider>
        <PrismicPreview repositoryName={repositoryName} />
      </body>
    </html>
  );
}
