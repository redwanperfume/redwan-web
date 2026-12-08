-- ==============================================================================
-- REDWAN PERFUME — Migration 003: Initial Seed Data
-- Run this third in your Supabase SQL Editor to populate default settings,
-- signature collections, and starter fragrances.
-- ==============================================================================

-- 1. Default Site Settings (singleton row)
INSERT INTO public.site_settings (
  id, brand_name, brand_tagline, phone, whatsapp_number, whatsapp_default_message,
  email, address, city_country, business_hours,
  instagram_url, youtube_url, linkedin_url,
  hero_eyebrow, hero_title, hero_subtitle, show_prices, ecommerce_mode
)
VALUES (
  1,
  'REDWAN PERFUME',
  'The art of fine fragrance.',
  '+91 98765 43210',
  '919876543210',
  'Hello REDWAN Perfume, I would like to enquire about your fine fragrances and partnership opportunities.',
  'info@redwanperfume.in',
  'REDWAN Fragrance House, Bandra Kurla Complex, Mumbai, Maharashtra 400051, India',
  'India',
  'Mon – Sat, 10:00 AM – 7:00 PM IST',
  'https://instagram.com/redwanperfume',
  'https://youtube.com/@redwanperfume',
  'https://linkedin.com/company/redwanperfume',
  'THE ART OF FINE FRAGRANCE',
  'A World of 1000+ Fragrances',
  'An extraordinary collection of perfumes crafted with global expertise, premium ingredients and timeless elegance.',
  FALSE,
  FALSE
)
ON CONFLICT (id) DO NOTHING;

-- 2. Default Signature Collections
INSERT INTO public.collections (name, slug, tagline, description, image_url, theme_accent, is_featured, is_active, sort_order)
VALUES
  (
    'Signature Collection',
    'signature-collection',
    'Timeless fragrances for everyday elegance.',
    'Refined contemporary compositions blending Mediterranean citrus, white florals, and crisp cedarwood for effortless all-day sophistication.',
    '/images/collection-signature.png',
    'emerald',
    TRUE,
    TRUE,
    1
  ),
  (
    'Oud Collection',
    'oud-collection',
    'Rich, intense and long-lasting oriental fragrances.',
    'Deep resinous agarwood aged with smoked saffron, royal amber, and spiced leather — crafted for unmistakable presence and longevity.',
    '/images/collection-oud.png',
    'gold',
    TRUE,
    TRUE,
    2
  ),
  (
    'Premium Collection',
    'premium-collection',
    'Exclusive fragrances crafted with rare ingredients.',
    'Small-batch extrait de parfum masterpieces sourced from Grasse rose absolutes, Mysore sandalwood, and rare botanical distillations.',
    '/images/collection-premium.png',
    'burgundy',
    TRUE,
    TRUE,
    3
  )
ON CONFLICT (slug) DO NOTHING;

-- 3. Starter Fragrances
INSERT INTO public.products (
  collection_id, name, slug, sku, short_description, description,
  fragrance_family, concentration, volume_ml, price_inr,
  top_notes, heart_notes, base_notes, gender_profile, longevity,
  image_url, is_featured, is_active, in_stock, sort_order
)
VALUES
  (
    (SELECT id FROM public.collections WHERE slug = 'signature-collection' LIMIT 1),
    'REDWAN Royal Cobalt',
    'redwan-royal-cobalt',
    'RDW-SIG-001',
    'Crisp Calabrian bergamot and white jasmine anchored by velvet amberwood.',
    'Our flagship Eau de Parfum balancing luminous Mediterranean citrus with nocturnal jasmine sambac and warm mineral woods.',
    'Fresh Woody Floral',
    'Eau de Parfum',
    50,
    4800,
    ARRAY['Calabrian Bergamot', 'White Neroli', 'Pink Pepper'],
    ARRAY['Jasmine Sambac', 'Iris Pallida', 'Violet Leaf'],
    ARRAY['Atlas Cedar', 'Amberwood', 'White Musk'],
    'Unisex',
    '10–12 Hours',
    '/images/hero-bottle.png',
    TRUE,
    TRUE,
    TRUE,
    1
  ),
  (
    (SELECT id FROM public.collections WHERE slug = 'oud-collection' LIMIT 1),
    'Obsidian Oud Royale',
    'obsidian-oud-royale',
    'RDW-OUD-001',
    'Smoked Cambodian oud intertwined with Kashmiri saffron and golden amber.',
    'An opulent oriental creation matured in small batches for deep projection and an unforgettable smoky-sweet dry down.',
    'Woody Oriental',
    'Extrait de Parfum',
    100,
    7900,
    ARRAY['Kashmiri Saffron', 'Black Cardamom', 'Nutmeg'],
    ARRAY['Cambodian Oud', 'Damask Rose', 'Incense Resin'],
    ARRAY['Smoked Amber', 'Sandalwood', 'Suede Leather'],
    'Unisex',
    '14+ Hours',
    '/images/collection-oud.png',
    TRUE,
    TRUE,
    TRUE,
    2
  ),
  (
    (SELECT id FROM public.collections WHERE slug = 'premium-collection' LIMIT 1),
    'Velvet Crimson Elixir',
    'velvet-crimson-elixir',
    'RDW-PRM-001',
    'Grasse centifolia rose layered over warm labdanum, tonka, and spiced plum.',
    'Crafted with rare French rose absolute and velvety balsamic resins, Velvet Crimson Elixir embodies haute perfumery.',
    'Amber Floral',
    'Extrait de Parfum',
    50,
    8500,
    ARRAY['Spiced Plum', 'Blood Orange', 'Saffron Mist'],
    ARRAY['Grasse Rose Absolute', 'Peony', 'Praline'],
    ARRAY['Labdanum', 'Roasted Tonka', 'Bourbon Vanilla'],
    'Unisex',
    '12–14 Hours',
    '/images/collection-premium.png',
    TRUE,
    TRUE,
    TRUE,
    3
  ),
  (
    (SELECT id FROM public.collections WHERE slug = 'premium-collection' LIMIT 1),
    'Solstice Amber Reserve',
    'solstice-amber-reserve',
    'RDW-PRM-002',
    'Luminous golden amber, Madagascar vanilla bean, and aged patchouli.',
    'A radiant evening elixir built around warm resinous ambergris accords and golden benzoin tears.',
    'Oriental Amber',
    'Eau de Parfum',
    100,
    6900,
    ARRAY['Mandarin Zest', 'Cinnamon Bark', 'Elemi'],
    ARRAY['Golden Amber', 'Benzoin', 'Cistus'],
    ARRAY['Madagascar Vanilla', 'Aged Patchouli', 'Cashmere Wood'],
    'Unisex',
    '12+ Hours',
    '/images/cta-amber-bottle.png',
    TRUE,
    TRUE,
    TRUE,
    4
  )
ON CONFLICT (slug) DO NOTHING;
