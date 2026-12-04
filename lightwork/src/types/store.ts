import type { ImageField, KeyTextField, RichTextField } from "@prismicio/client";

export interface StoreProduct {
  id: string;
  uid: string | null;
  name: string;
  category: string;
  price: number | null;
  salePrice: number | null;
  isOnSale: boolean;
  sku: string | null;
  sizes: string[];
  badge: string | null;
  description: string | null;
  richDescription?: RichTextField | null;
  inStock: boolean;
  image: ImageField<never> | null;
  fallbackImageUrl?: string | null;
  galleryImages?: Array<{ image: ImageField<never> | null; fallbackUrl?: string }>;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  announcementBar: string;
  whatsappNumber: string;
  instagramUrl: string;
  tiktokUrl: string;
  email: string;
  location: string;
}

export interface GalleryPhoto {
  id: string;
  image: ImageField<never> | null;
  fallbackUrl?: string;
  caption: string;
  tag: string;
}

export interface StoryPillar {
  title: KeyTextField | string;
  description: KeyTextField | string;
}
