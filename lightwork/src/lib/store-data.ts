import { cacheLife, cacheTag } from "next/cache";
import { cacheTagPrismicPages } from "@prismicio/next";
import { createClient } from "@/prismicio";
import type { SiteSettings } from "@/types/store";
import { DEFAULT_SETTINGS } from "@/lib/store-defaults";
import { getBusinessWhatsAppNumber } from "@/utils/whatsapp";

export {
  DEFAULT_SETTINGS,
  DEFAULT_SIZES,
  FALLBACK_GALLERY_PHOTOS,
  FALLBACK_PRODUCTS,
  mapCatalogueItem,
  mapProductDocument,
  parseSizes,
} from "@/lib/store-defaults";

export async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function getSiteSettings(ref?: string): Promise<SiteSettings> {
  "use cache";
  cacheLife("max");
  cacheTag("prismic", "settings");
  try {
    const client = createClient();
    const doc = await client.getSingle("settings", { ref });
    cacheTagPrismicPages([doc]);
    const d = doc.data;
    return {
      siteName: d.site_name || DEFAULT_SETTINGS.siteName,
      tagline: d.tagline || DEFAULT_SETTINGS.tagline,
      announcementBar: d.announcement_bar || DEFAULT_SETTINGS.announcementBar,
      whatsappNumber: getBusinessWhatsAppNumber(d.whatsapp_number),
      instagramUrl: d.instagram_url || DEFAULT_SETTINGS.instagramUrl,
      tiktokUrl: d.tiktok_url || DEFAULT_SETTINGS.tiktokUrl,
      email: d.email || DEFAULT_SETTINGS.email,
      location: d.location || DEFAULT_SETTINGS.location,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function getHomePage(ref?: string) {
  "use cache";
  cacheLife("max");
  cacheTag("prismic", "home_page");
  try {
    const client = createClient();
    const page = await client.getSingle("home_page", { ref });
    cacheTagPrismicPages([page]);
    return page;
  } catch {
    return null;
  }
}

export async function getShopPage(ref?: string) {
  "use cache";
  cacheLife("max");
  cacheTag("prismic", "shop_page");
  try {
    const client = createClient();
    const page = await client.getSingle("shop_page", { ref });
    cacheTagPrismicPages([page]);
    return page;
  } catch {
    return null;
  }
}

export async function getAllProductDocuments(ref?: string) {
  "use cache";
  cacheLife("max");
  cacheTag("prismic", "products");
  try {
    const client = createClient();
    const docs = await client.getAllByType("product", { ref });
    if (docs.length > 0) {
      cacheTagPrismicPages(docs);
    }
    return docs;
  } catch {
    return [];
  }
}

export async function getProductByUid(uid: string, ref?: string) {
  "use cache";
  cacheLife("max");
  cacheTag("prismic", `product:${uid}`);
  try {
    const client = createClient();
    const doc = await client.getByUID("product", uid, { ref });
    cacheTagPrismicPages([doc]);
    return doc;
  } catch {
    return null;
  }
}

export async function getOurStoryPage(ref?: string) {
  "use cache";
  cacheLife("max");
  cacheTag("prismic", "our_story");
  try {
    const client = createClient();
    const page = await client.getSingle("our_story", { ref });
    cacheTagPrismicPages([page]);
    return page;
  } catch {
    return null;
  }
}

export async function getGalleryPage(ref?: string) {
  "use cache";
  cacheLife("max");
  cacheTag("prismic", "gallery");
  try {
    const client = createClient();
    const page = await client.getSingle("gallery", { ref });
    cacheTagPrismicPages([page]);
    return page;
  } catch {
    return null;
  }
}

export async function getContactPage(ref?: string) {
  "use cache";
  cacheLife("max");
  cacheTag("prismic", "contact");
  try {
    const client = createClient();
    const page = await client.getSingle("contact", { ref });
    cacheTagPrismicPages([page]);
    return page;
  } catch {
    return null;
  }
}
