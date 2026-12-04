import type * as prismic from "@prismicio/client";

type Simplify<T> = { [KeyType in keyof T]: T[KeyType] };

type ContactDocumentDataSlicesSlice = never;

interface ContactDocumentData {
	headline: prismic.KeyTextField;
	subtitle: prismic.KeyTextField;
	whatsapp_display: prismic.KeyTextField;
	email: prismic.KeyTextField;
	location: prismic.KeyTextField;
	business_hours: prismic.KeyTextField;
	delivery_note: prismic.RichTextField;
	slices: prismic.SliceZone<ContactDocumentDataSlicesSlice>;
	meta_title: prismic.KeyTextField;
	meta_description: prismic.KeyTextField;
	meta_image: prismic.ImageField<never>;
}

export type ContactDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<
	Simplify<ContactDocumentData>,
	"contact",
	Lang
>;

type GalleryDocumentDataSlicesSlice = never;

export interface GalleryDocumentDataPhotosItem {
	image: prismic.ImageField<never>;
	caption: prismic.KeyTextField;
	tag: prismic.KeyTextField;
}

interface GalleryDocumentData {
	headline: prismic.KeyTextField;
	subtitle: prismic.KeyTextField;
	photos: prismic.GroupField<Simplify<GalleryDocumentDataPhotosItem>>;
	slices: prismic.SliceZone<GalleryDocumentDataSlicesSlice>;
	meta_title: prismic.KeyTextField;
	meta_description: prismic.KeyTextField;
	meta_image: prismic.ImageField<never>;
}

export type GalleryDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<
	Simplify<GalleryDocumentData>,
	"gallery",
	Lang
>;

type HomePageDocumentDataSlicesSlice = HeroSectionSlice | ProductCatalogueSlice;

interface HomePageDocumentData {
	slices: prismic.SliceZone<HomePageDocumentDataSlicesSlice>;
	meta_title: prismic.KeyTextField;
	meta_description: prismic.KeyTextField;
	meta_image: prismic.ImageField<never>;
}

export type HomePageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<
	Simplify<HomePageDocumentData>,
	"home_page",
	Lang
>;

type OurStoryDocumentDataSlicesSlice = HeroSectionSlice;

export interface OurStoryDocumentDataPillarsItem {
	title: prismic.KeyTextField;
	description: prismic.KeyTextField;
}

interface OurStoryDocumentData {
	eyebrow: prismic.KeyTextField;
	headline: prismic.KeyTextField;
	lead: prismic.RichTextField;
	hero_image: prismic.ImageField<never>;
	story_body: prismic.RichTextField;
	pillars: prismic.GroupField<Simplify<OurStoryDocumentDataPillarsItem>>;
	slices: prismic.SliceZone<OurStoryDocumentDataSlicesSlice>;
	meta_title: prismic.KeyTextField;
	meta_description: prismic.KeyTextField;
	meta_image: prismic.ImageField<never>;
}

export type OurStoryDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<
	Simplify<OurStoryDocumentData>,
	"our_story",
	Lang
>;

type ProductDocumentDataSlicesSlice = ProductCatalogueSlice;

export interface ProductDocumentDataGalleryItem {
	image: prismic.ImageField<never>;
}

interface ProductDocumentData {
	product_name: prismic.KeyTextField;
	category: prismic.KeyTextField;
	price: prismic.NumberField;
	sale_price: prismic.NumberField;
	is_on_sale: prismic.BooleanField;
	sku: prismic.KeyTextField;
	sizes: prismic.KeyTextField;
	in_stock: prismic.BooleanField;
	featured_image: prismic.ImageField<never>;
	gallery: prismic.GroupField<Simplify<ProductDocumentDataGalleryItem>>;
	description: prismic.RichTextField;
	slices: prismic.SliceZone<ProductDocumentDataSlicesSlice>;
	meta_title: prismic.KeyTextField;
	meta_description: prismic.KeyTextField;
	meta_image: prismic.ImageField<never>;
}

export type ProductDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<
	Simplify<ProductDocumentData>,
	"product",
	Lang
>;

type SettingsDocumentDataSlicesSlice = never;

interface SettingsDocumentData {
	site_name: prismic.KeyTextField;
	tagline: prismic.KeyTextField;
	announcement_bar: prismic.KeyTextField;
	whatsapp_number: prismic.KeyTextField;
	instagram_url: prismic.KeyTextField;
	tiktok_url: prismic.KeyTextField;
	email: prismic.KeyTextField;
	location: prismic.KeyTextField;
	slices: prismic.SliceZone<SettingsDocumentDataSlicesSlice>;
	meta_title: prismic.KeyTextField;
	meta_description: prismic.KeyTextField;
	meta_image: prismic.ImageField<never>;
}

export type SettingsDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<
	Simplify<SettingsDocumentData>,
	"settings",
	Lang
>;

type ShopPageDocumentDataSlicesSlice = HeroSectionSlice | ProductCatalogueSlice;

interface ShopPageDocumentData {
	headline: prismic.KeyTextField;
	subtitle: prismic.KeyTextField;
	is_black_friday: prismic.BooleanField;
	slices: prismic.SliceZone<ShopPageDocumentDataSlicesSlice>;
	meta_title: prismic.KeyTextField;
	meta_description: prismic.KeyTextField;
	meta_image: prismic.ImageField<never>;
}

export type ShopPageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<
	Simplify<ShopPageDocumentData>,
	"shop_page",
	Lang
>;

export type AllDocumentTypes =
	| ContactDocument
	| GalleryDocument
	| HomePageDocument
	| OurStoryDocument
	| ProductDocument
	| SettingsDocument
	| ShopPageDocument;

export interface HeroSectionSliceDefaultPrimary {
	eyebrow: prismic.KeyTextField;
	heroimage: prismic.ImageField<never>;
	heading: prismic.RichTextField;
	subtext: prismic.RichTextField;
	cta_label: prismic.KeyTextField;
	cta_link: prismic.KeyTextField;
	secondary_cta_label: prismic.KeyTextField;
}

export type HeroSectionSliceDefault = prismic.SharedSliceVariation<
	"default",
	Simplify<HeroSectionSliceDefaultPrimary>,
	never
>;

type HeroSectionSliceVariation = HeroSectionSliceDefault;

export type HeroSectionSlice = prismic.SharedSlice<"hero_section", HeroSectionSliceVariation>;

export interface ProductCatalogueSliceDefaultPrimary {
	title: prismic.RichTextField;
	subtitle: prismic.RichTextField;
	is_black_friday: prismic.BooleanField;
}

export interface ProductCatalogueSliceDefaultItem {
	product_name: prismic.KeyTextField;
	category: prismic.KeyTextField;
	price: prismic.NumberField;
	sale_price: prismic.NumberField;
	image: prismic.ImageField<never>;
	sku: prismic.KeyTextField;
	sizes: prismic.KeyTextField;
	badge: prismic.KeyTextField;
	description: prismic.KeyTextField;
	product_link: prismic.LinkField;
}

export type ProductCatalogueSliceDefault = prismic.SharedSliceVariation<
	"default",
	Simplify<ProductCatalogueSliceDefaultPrimary>,
	Simplify<ProductCatalogueSliceDefaultItem>
>;

type ProductCatalogueSliceVariation = ProductCatalogueSliceDefault;

export type ProductCatalogueSlice = prismic.SharedSlice<
	"product_catalogue",
	ProductCatalogueSliceVariation
>;

declare module "@prismicio/client" {
	interface CreateClient {
		(repositoryNameOrEndpoint: string, options?: prismic.ClientConfig): prismic.Client<AllDocumentTypes>;
	}

	interface CreateWriteClient {
		(repositoryNameOrEndpoint: string, options: prismic.WriteClientConfig): prismic.WriteClient<AllDocumentTypes>;
	}

	interface CreateMigration {
		(): prismic.Migration<AllDocumentTypes>;
	}

	namespace Content {
		export type {
			ContactDocument,
			ContactDocumentData,
			ContactDocumentDataSlicesSlice,
			GalleryDocument,
			GalleryDocumentData,
			GalleryDocumentDataPhotosItem,
			GalleryDocumentDataSlicesSlice,
			HomePageDocument,
			HomePageDocumentData,
			HomePageDocumentDataSlicesSlice,
			OurStoryDocument,
			OurStoryDocumentData,
			OurStoryDocumentDataPillarsItem,
			OurStoryDocumentDataSlicesSlice,
			ProductDocument,
			ProductDocumentData,
			ProductDocumentDataGalleryItem,
			ProductDocumentDataSlicesSlice,
			SettingsDocument,
			SettingsDocumentData,
			SettingsDocumentDataSlicesSlice,
			ShopPageDocument,
			ShopPageDocumentData,
			ShopPageDocumentDataSlicesSlice,
			AllDocumentTypes,
			HeroSectionSlice,
			HeroSectionSliceDefaultPrimary,
			HeroSectionSliceVariation,
			HeroSectionSliceDefault,
			ProductCatalogueSlice,
			ProductCatalogueSliceDefaultPrimary,
			ProductCatalogueSliceDefaultItem,
			ProductCatalogueSliceVariation,
			ProductCatalogueSliceDefault,
		};
	}
}
