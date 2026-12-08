-- ==============================================================================
-- REDWAN PERFUME — Migration 004: Role Grants & Schema Cache Reload
-- Run this in Supabase SQL Editor to fix "permission denied for table ..."
-- RLS policies in 002_rls_policies.sql still strictly control row access.
-- ==============================================================================

GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Public read access (filtered by RLS policies)
GRANT SELECT ON public.site_settings TO anon, authenticated;
GRANT SELECT ON public.collections TO anon, authenticated;
GRANT SELECT ON public.products TO anon, authenticated;

-- Public enquiry submission (validated by RLS policy)
GRANT INSERT ON public.enquiries TO anon, authenticated;

-- Authenticated admin operations (strictly gated by public.is_admin() RLS)
GRANT INSERT, UPDATE, DELETE ON public.site_settings TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.collections TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.products TO authenticated;
GRANT SELECT, UPDATE, DELETE ON public.enquiries TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.admin_profiles TO authenticated;

GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated;

-- Refresh PostgREST schema cache
NOTIFY pgrst, 'reload schema';
