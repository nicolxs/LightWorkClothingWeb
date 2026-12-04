import type { Content } from "@prismicio/client";
import type { GalleryPhoto, SiteSettings, StoreProduct } from "@/types/store";
import { getBusinessWhatsAppNumber } from "@/utils/whatsapp";

export const DEFAULT_SIZES = ["S", "M", "L", "XL"];

export function parseSizes(raw?: string | null): string[] {
  if (!raw || !raw.trim()) return DEFAULT_SIZES;
  const parsed = raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return parsed.length > 0 ? parsed : DEFAULT_SIZES;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  siteName: "Lightwork Clothing",
  tagline: "Minimalist streetwear built for everyday movement. Order direct via WhatsApp.",
  announcementBar: "No card needed • Order directly via WhatsApp • Windhoek & nationwide delivery",
  whatsappNumber: getBusinessWhatsAppNumber(),
  instagramUrl: "https://instagram.com",
  tiktokUrl: "https://tiktok.com",
  email: "hello@lightworkclothing.com",
  location: "Windhoek, Namibia",
};

/**
 * Fallback starter catalog shown only when no published Prismic products exist yet.
 * Replaced automatically as soon as products are published in Prismic.
 */
export const FALLBACK_PRODUCTS: StoreProduct[] = [
  {
    id: "lw-tee-001",
    uid: "heavyweight-boxy-tee-onyx",
    name: "Heavyweight Boxy Tee — Onyx",
    category: "Tees",
    price: 480,
    salePrice: 390,
    isOnSale: false,
    sku: "LW-TEE-001",
    sizes: ["S", "M", "L", "XL"],
    badge: "Core Drop",
    description:
      "300gsm combed heavyweight cotton with a relaxed dropped-shoulder silhouette and high-density Lightwork chest mark.",
    inStock: true,
    image: null,
    fallbackImageUrl: "/placeholders/tee-onyx.svg",
  },
  {
    id: "lw-hod-002",
    uid: "essential-fleece-hoodie-ash",
    name: "Essential Fleece Hoodie — Ash",
    category: "Hoodies",
    price: 980,
    salePrice: 820,
    isOnSale: false,
    sku: "LW-HOD-002",
    sizes: ["S", "M", "L", "XL"],
    badge: "Bestseller",
    description:
      "450gsm brushed loop-back fleece, double-lined structured hood, and tonal embroidery for crisp all-season layering.",
    inStock: true,
    image: null,
    fallbackImageUrl: "/placeholders/hoodie-ash.svg",
  },
  {
    id: "lw-crg-003",
    uid: "utility-track-pant-charcoal",
    name: "Utility Track Pant — Charcoal",
    category: "Bottoms",
    price: 850,
    salePrice: null,
    isOnSale: false,
    sku: "LW-CRG-003",
    sizes: ["S", "M", "L", "XL"],
    badge: "New Arrival",
    description:
      "Structured cotton-nylon blend with articulated knees, concealed zip pockets, and adjustable ankle toggles.",
    inStock: true,
    image: null,
    fallbackImageUrl: "/placeholders/pant-charcoal.svg",
  },
  {
    id: "lw-cap-004",
    uid: "signature-structured-cap-black",
    name: "Signature Structured Cap",
    category: "Accessories",
    price: 320,
    salePrice: 260,
    isOnSale: false,
    sku: "LW-CAP-004",
    sizes: ["One Size"],
    badge: "Limited",
    description:
      "6-panel washed cotton twill cap with raised red dot emblem and metal strapback closure.",
    inStock: true,
    image: null,
    fallbackImageUrl: "/placeholders/cap-black.svg",
  },
];

export const FALLBACK_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "look-1",
    image: null,
    fallbackUrl: "/placeholders/tee-onyx.svg",
    caption: "Drop 01 — Heavyweight Boxy Tee in Onyx",
    tag: "Core Drop",
  },
  {
    id: "look-2",
    image: null,
    fallbackUrl: "/placeholders/hoodie-ash.svg",
    caption: "Studio Study — 450gsm Essential Fleece Hoodie",
    tag: "Studio",
  },
  {
    id: "look-3",
    image: null,
    fallbackUrl: "/placeholders/pant-charcoal.svg",
    caption: "Street Uniform — Utility Track Pant & Layered Tee",
    tag: "Street",
  },
  {
    id: "look-4",
    image: null,
    fallbackUrl: "/placeholders/cap-black.svg",
    caption: "Finishing Details — Signature Structured Cap",
    tag: "Accessories",
  },
];

export function mapProductDocument(doc: Content.ProductDocument): StoreProduct {
  const data = doc.data;
  const galleryImages = (data.gallery ?? [])
    .map((g) => ({ image: g.image ?? null }))
    .filter((g) => Boolean(g.image?.url));

  return {
    id: doc.id,
    uid: doc.uid,
    name: data.product_name ?? doc.uid.replace(/-/g, " "),
    category: data.category ?? "Apparel",
    price: typeof data.price === "number" ? data.price : null,
    salePrice: typeof data.sale_price === "number" ? data.sale_price : null,
    isOnSale: Boolean(data.is_on_sale),
    sku: data.sku ?? null,
    sizes: parseSizes(data.sizes),
    badge: data.is_on_sale ? "Sale" : null,
    description: null,
    richDescription: data.description ?? null,
    inStock: data.in_stock ?? true,
    image: data.featured_image ?? null,
    galleryImages,
  };
}

export function mapCatalogueItem(
  item: Content.ProductCatalogueSliceDefaultItem,
  index: number,
  isBlackFriday: boolean,
): StoreProduct {
  const linkedDoc =
    item.product_link &&
    "uid" in item.product_link &&
    typeof item.product_link.uid === "string"
      ? item.product_link.uid
      : null;

  return {
    id: `${item.sku ?? item.product_name ?? "item"}-${index}`,
    uid: linkedDoc,
    name: item.product_name ?? "Untitled piece",
    category: item.category ?? "Apparel",
    price: typeof item.price === "number" ? item.price : null,
    salePrice: typeof item.sale_price === "number" ? item.sale_price : null,
    isOnSale: isBlackFriday,
    sku: item.sku ?? null,
    sizes: parseSizes(item.sizes),
    badge: item.badge ?? (isBlackFriday ? "Black Friday" : null),
    description: item.description ?? null,
    inStock: true,
    image: item.image ?? null,
  };
}
