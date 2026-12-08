-- ==============================================================================
-- REDWAN PERFUME — Migration 001: Initial Database Schema
-- Run this first in your Supabase SQL Editor.
-- Designed for brand presence + WhatsApp enquiry today, and seamless
-- transition to full e-commerce (prices, SKUs, inventory, variants).
-- ==============================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ------------------------------------------------------------------------------
-- Utility trigger function to maintain updated_at timestamps
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- ------------------------------------------------------------------------------
-- 1. Admin Profiles (linked to Supabase auth.users)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL DEFAULT 'REDWAN Admin',
  role TEXT NOT NULL DEFAULT 'super_admin' CHECK (role IN ('super_admin', 'editor')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER set_admin_profiles_updated_at
  BEFORE UPDATE ON public.admin_profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ------------------------------------------------------------------------------
-- 2. Collections
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.collections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  tagline TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  cloudinary_public_id TEXT,
  theme_accent TEXT NOT NULL DEFAULT 'emerald' CHECK (theme_accent IN ('emerald', 'gold', 'burgundy', 'obsidian')),
  is_featured BOOLEAN NOT NULL DEFAULT TRUE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_collections_active_sort
  ON public.collections (is_active, sort_order, created_at DESC);

CREATE TRIGGER set_collections_updated_at
  BEFORE UPDATE ON public.collections
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ------------------------------------------------------------------------------
-- 3. Products (Fragrances — E-Commerce Ready)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id UUID REFERENCES public.collections(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  sku TEXT UNIQUE,
  short_description TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  fragrance_family TEXT NOT NULL DEFAULT 'Woody Oriental',
  concentration TEXT NOT NULL DEFAULT 'Eau de Parfum'
    CHECK (concentration IN ('Extrait de Parfum', 'Eau de Parfum', 'Pure Attar', 'Oud Oil', 'Eau de Toilette')),
  volume_ml INTEGER NOT NULL DEFAULT 50 CHECK (volume_ml > 0),
  price_inr NUMERIC(10, 2) CHECK (price_inr IS NULL OR price_inr >= 0),
  compare_at_price_inr NUMERIC(10, 2) CHECK (compare_at_price_inr IS NULL OR compare_at_price_inr >= 0),
  top_notes TEXT[] NOT NULL DEFAULT '{}',
  heart_notes TEXT[] NOT NULL DEFAULT '{}',
  base_notes TEXT[] NOT NULL DEFAULT '{}',
  gender_profile TEXT NOT NULL DEFAULT 'Unisex' CHECK (gender_profile IN ('Unisex', 'Masculine', 'Feminine')),
  longevity TEXT NOT NULL DEFAULT '10–12 Hours',
  image_url TEXT NOT NULL DEFAULT '',
  cloudinary_public_id TEXT,
  gallery_urls TEXT[] NOT NULL DEFAULT '{}',
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  in_stock BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_products_collection_id ON public.products (collection_id);
CREATE INDEX IF NOT EXISTS idx_products_active_featured ON public.products (is_active, is_featured, sort_order);
CREATE INDEX IF NOT EXISTS idx_products_fragrance_family ON public.products (fragrance_family);

CREATE TRIGGER set_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ------------------------------------------------------------------------------
-- 4. Enquiries (Partner, Distributor, Franchise, Product, General)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_type TEXT NOT NULL DEFAULT 'partner'
    CHECK (enquiry_type IN ('partner', 'distributor', 'franchise', 'product', 'general')),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  company_name TEXT DEFAULT '',
  city TEXT DEFAULT '',
  country TEXT DEFAULT 'India',
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  product_name TEXT DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'contacted', 'qualified', 'closed')),
  admin_notes TEXT DEFAULT '',
  source TEXT NOT NULL DEFAULT 'website' CHECK (source IN ('website', 'whatsapp')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status_created ON public.enquiries (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enquiries_type ON public.enquiries (enquiry_type);
CREATE INDEX IF NOT EXISTS idx_enquiries_product_id ON public.enquiries (product_id);

CREATE TRIGGER set_enquiries_updated_at
  BEFORE UPDATE ON public.enquiries
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ------------------------------------------------------------------------------
-- 5. Site Settings (Singleton Row id = 1 for Contact Details & CMS Config)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.site_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  brand_name TEXT NOT NULL DEFAULT 'REDWAN PERFUME',
  brand_tagline TEXT NOT NULL DEFAULT 'The art of fine fragrance.',
  phone TEXT NOT NULL DEFAULT '+91 98765 43210',
  whatsapp_number TEXT NOT NULL DEFAULT '919876543210',
  whatsapp_default_message TEXT NOT NULL DEFAULT 'Hello REDWAN Perfume, I would like to enquire about your fragrances and partnership opportunities.',
  email TEXT NOT NULL DEFAULT 'info@redwanperfume.in',
  address TEXT NOT NULL DEFAULT 'REDWAN Fragrance House, Mumbai, Maharashtra, India',
  city_country TEXT NOT NULL DEFAULT 'India',
  business_hours TEXT NOT NULL DEFAULT 'Mon – Sat, 10:00 AM – 7:00 PM IST',
  instagram_url TEXT NOT NULL DEFAULT 'https://instagram.com/redwanperfume',
  youtube_url TEXT NOT NULL DEFAULT 'https://youtube.com/@redwanperfume',
  linkedin_url TEXT NOT NULL DEFAULT 'https://linkedin.com/company/redwanperfume',
  hero_eyebrow TEXT NOT NULL DEFAULT 'THE ART OF FINE FRAGRANCE',
  hero_title TEXT NOT NULL DEFAULT 'A World of 1000+ Fragrances',
  hero_subtitle TEXT NOT NULL DEFAULT 'An extraordinary collection of perfumes crafted with global expertise, premium ingredients and timeless elegance.',
  show_prices BOOLEAN NOT NULL DEFAULT FALSE,
  ecommerce_mode BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER set_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
