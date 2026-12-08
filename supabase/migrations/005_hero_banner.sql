-- ==============================================================================
-- REDWAN PERFUME — Migration 005: CMS Full-Width Hero Banner Fields
-- Run this in your Supabase SQL Editor.
-- ==============================================================================

ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS hero_banner_url TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS hero_banner_public_id TEXT,
  ADD COLUMN IF NOT EXISTS hero_banner_mobile_url TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS hero_banner_mobile_public_id TEXT,
  ADD COLUMN IF NOT EXISTS hero_banner_link TEXT NOT NULL DEFAULT '/collections',
  ADD COLUMN IF NOT EXISTS hero_banner_alt TEXT NOT NULL DEFAULT 'REDWAN Perfume Banner';

NOTIFY pgrst, 'reload schema';
