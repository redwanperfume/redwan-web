export type CollectionThemeAccent = "emerald" | "gold" | "burgundy" | "obsidian";

export type FragranceConcentration =
  | "Extrait de Parfum"
  | "Eau de Parfum"
  | "Pure Attar"
  | "Oud Oil"
  | "Eau de Toilette";

export type GenderProfile = "Unisex" | "Masculine" | "Feminine";

export type EnquiryType =
  | "partner"
  | "distributor"
  | "franchise"
  | "product"
  | "general";

export type EnquiryStatus = "new" | "contacted" | "qualified" | "closed";

export interface Collection {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  image_url: string;
  cloudinary_public_id?: string | null;
  theme_accent: CollectionThemeAccent;
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  collection_id: string | null;
  collection_name?: string;
  collection_slug?: string;
  name: string;
  slug: string;
  sku: string | null;
  short_description: string;
  description: string;
  fragrance_family: string;
  concentration: FragranceConcentration;
  volume_ml: number;
  price_inr: number | null;
  compare_at_price_inr?: number | null;
  top_notes: string[];
  heart_notes: string[];
  base_notes: string[];
  gender_profile: GenderProfile;
  longevity: string;
  image_url: string;
  cloudinary_public_id?: string | null;
  gallery_urls: string[];
  is_featured: boolean;
  is_active: boolean;
  in_stock: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Enquiry {
  id: string;
  enquiry_type: EnquiryType;
  full_name: string;
  email: string;
  phone: string;
  company_name: string;
  city: string;
  country: string;
  product_id?: string | null;
  product_name?: string;
  message: string;
  status: EnquiryStatus;
  admin_notes: string;
  source: "website" | "whatsapp";
  created_at: string;
  updated_at: string;
}

export interface SiteSettings {
  id: number;
  brand_name: string;
  brand_tagline: string;
  phone: string;
  whatsapp_number: string;
  whatsapp_default_message: string;
  email: string;
  address: string;
  city_country: string;
  business_hours: string;
  instagram_url: string;
  youtube_url: string;
  linkedin_url: string;
  hero_eyebrow: string;
  hero_title: string;
  hero_subtitle: string;
  hero_banner_url?: string;
  hero_banner_public_id?: string | null;
  hero_banner_mobile_url?: string;
  hero_banner_mobile_public_id?: string | null;
  hero_banner_link?: string;
  hero_banner_alt?: string;
  show_prices: boolean;
  ecommerce_mode: boolean;
  updated_at: string;
}

export interface AdminUser {
  id: string;
  email: string;
  full_name: string;
  role: "super_admin" | "editor";
  mode: "supabase" | "demo";
}
