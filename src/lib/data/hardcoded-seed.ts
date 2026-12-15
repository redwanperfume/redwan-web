import type { Collection, Enquiry, Product, SiteSettings } from "@/types/database";

const NOW = "2026-01-15T10:00:00.000Z";

export const HARDCODED_SITE_SETTINGS: SiteSettings = {
  id: 1,
  brand_name: "REDWAN PERFUME",
  brand_tagline: "The art of fine fragrance.",
  phone: "+91 98765 43210",
  whatsapp_number: "919876543210",
  whatsapp_default_message:
    "Hello REDWAN Perfume, I would like to enquire about your fine fragrances and partnership opportunities.",
  email: "info@redwanperfume.in",
  address: "REDWAN Fragrance House, Bandra Kurla Complex, Mumbai, Maharashtra 400051",
  city_country: "India",
  business_hours: "Mon – Sat, 10:00 AM – 7:00 PM IST",
  instagram_url: "https://instagram.com/redwanperfume",
  youtube_url: "https://youtube.com/@redwanperfume",
  linkedin_url: "https://linkedin.com/company/redwanperfume",
  hero_eyebrow: "THE ART OF FINE FRAGRANCE",
  hero_title: "A World of 1000+ Fragrances",
  hero_subtitle:
    "An extraordinary collection of perfumes crafted with global expertise, premium ingredients and timeless elegance.",
  hero_banner_url: "/images/hero-bottle.jpg",
  hero_banner_public_id: null,
  hero_banner_mobile_url: "/images/redwan-bottle.jpg",
  hero_banner_mobile_public_id: null,
  hero_banner_link: "/collections",
  hero_banner_alt: "REDWAN Perfume — Signature Collection",
  show_prices: false,
  ecommerce_mode: false,
  updated_at: NOW,
};

export const HARDCODED_COLLECTIONS: Collection[] = [
  {
    id: "col-signature",
    name: "Signature Collection",
    slug: "signature-collection",
    tagline: "Timeless fragrances for everyday elegance.",
    description:
      "Refined contemporary compositions blending Mediterranean citrus, white florals, and crisp cedarwood for effortless all-day sophistication.",
    image_url: "/images/redwan-bottle.jpg",
    theme_accent: "emerald",
    is_featured: true,
    is_active: true,
    sort_order: 1,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "col-oud",
    name: "Oud Collection",
    slug: "oud-collection",
    tagline: "Rich, intense and long-lasting oriental fragrances.",
    description:
      "Deep resinous agarwood aged with smoked saffron, royal amber, and spiced leather — crafted for unmistakable presence and longevity.",
    image_url:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1000&q=85",
    theme_accent: "gold",
    is_featured: true,
    is_active: true,
    sort_order: 2,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "col-premium",
    name: "Premium Collection",
    slug: "premium-collection",
    tagline: "Exclusive fragrances crafted with rare ingredients.",
    description:
      "Small-batch extrait de parfum masterpieces sourced from Grasse rose absolutes, Mysore sandalwood, and rare botanical distillations.",
    image_url:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1000&q=85",
    theme_accent: "burgundy",
    is_featured: true,
    is_active: true,
    sort_order: 3,
    created_at: NOW,
    updated_at: NOW,
  },
];

export const HARDCODED_PRODUCTS: Product[] = [
  {
    id: "prod-royal-cobalt",
    collection_id: "col-signature",
    collection_name: "Signature Collection",
    collection_slug: "signature-collection",
    name: "REDWAN Royal Cobalt",
    slug: "redwan-royal-cobalt",
    sku: "RDW-SIG-001",
    short_description:
      "Crisp Calabrian bergamot and white jasmine anchored by velvet amberwood.",
    description:
      "Our flagship Eau de Parfum balancing luminous Mediterranean citrus with nocturnal jasmine sambac and warm mineral woods.",
    fragrance_family: "Fresh Woody Floral",
    concentration: "Eau de Parfum",
    volume_ml: 50,
    price_inr: 4800,
    compare_at_price_inr: 5600,
    top_notes: ["Calabrian Bergamot", "White Neroli", "Pink Pepper"],
    heart_notes: ["Jasmine Sambac", "Iris Pallida", "Violet Leaf"],
    base_notes: ["Atlas Cedar", "Amberwood", "White Musk"],
    gender_profile: "Unisex",
    longevity: "10–12 Hours",
    image_url: "/images/redwan-bottle.jpg",
    gallery_urls: ["/images/redwan-bottle.jpg"],
    is_featured: true,
    is_active: true,
    in_stock: true,
    sort_order: 1,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "prod-obsidian-oud",
    collection_id: "col-oud",
    collection_name: "Oud Collection",
    collection_slug: "oud-collection",
    name: "Obsidian Oud Royale",
    slug: "obsidian-oud-royale",
    sku: "RDW-OUD-001",
    short_description:
      "Smoked Cambodian oud intertwined with Kashmiri saffron and golden amber.",
    description:
      "An opulent oriental creation matured in small batches for deep projection and an unforgettable smoky-sweet dry down.",
    fragrance_family: "Woody Oriental",
    concentration: "Extrait de Parfum",
    volume_ml: 100,
    price_inr: 7900,
    compare_at_price_inr: 8900,
    top_notes: ["Kashmiri Saffron", "Black Cardamom", "Nutmeg"],
    heart_notes: ["Cambodian Oud", "Damask Rose", "Incense Resin"],
    base_notes: ["Smoked Amber", "Sandalwood", "Suede Leather"],
    gender_profile: "Unisex",
    longevity: "14+ Hours",
    image_url:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1000&q=85",
    gallery_urls: [],
    is_featured: true,
    is_active: true,
    in_stock: true,
    sort_order: 2,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "prod-velvet-crimson",
    collection_id: "col-premium",
    collection_name: "Premium Collection",
    collection_slug: "premium-collection",
    name: "Velvet Crimson Elixir",
    slug: "velvet-crimson-elixir",
    sku: "RDW-PRM-001",
    short_description:
      "Grasse centifolia rose layered over warm labdanum, tonka, and spiced plum.",
    description:
      "Crafted with rare French rose absolute and velvety balsamic resins, Velvet Crimson Elixir embodies haute perfumery.",
    fragrance_family: "Amber Floral",
    concentration: "Extrait de Parfum",
    volume_ml: 50,
    price_inr: 8500,
    compare_at_price_inr: null,
    top_notes: ["Spiced Plum", "Blood Orange", "Saffron Mist"],
    heart_notes: ["Grasse Rose Absolute", "Peony", "Praline"],
    base_notes: ["Labdanum", "Roasted Tonka", "Bourbon Vanilla"],
    gender_profile: "Unisex",
    longevity: "12–14 Hours",
    image_url:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1000&q=85",
    gallery_urls: [],
    is_featured: true,
    is_active: true,
    in_stock: true,
    sort_order: 3,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "prod-solstice-amber",
    collection_id: "col-premium",
    collection_name: "Premium Collection",
    collection_slug: "premium-collection",
    name: "Solstice Amber Reserve",
    slug: "solstice-amber-reserve",
    sku: "RDW-PRM-002",
    short_description:
      "Luminous golden amber, Madagascar vanilla bean, and aged patchouli.",
    description:
      "A radiant evening elixir built around warm resinous ambergris accords and golden benzoin tears.",
    fragrance_family: "Oriental Amber",
    concentration: "Eau de Parfum",
    volume_ml: 100,
    price_inr: 6900,
    compare_at_price_inr: null,
    top_notes: ["Mandarin Zest", "Cinnamon Bark", "Elemi"],
    heart_notes: ["Golden Amber", "Benzoin", "Cistus"],
    base_notes: ["Madagascar Vanilla", "Aged Patchouli", "Cashmere Wood"],
    gender_profile: "Unisex",
    longevity: "12+ Hours",
    image_url:
      "https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=1000&q=85",
    gallery_urls: [],
    is_featured: true,
    is_active: true,
    in_stock: true,
    sort_order: 4,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "prod-emerald-vetiver",
    collection_id: "col-signature",
    collection_name: "Signature Collection",
    collection_slug: "signature-collection",
    name: "Emerald Vetiver Atelier",
    slug: "emerald-vetiver-atelier",
    sku: "RDW-SIG-002",
    short_description:
      "Crisp Haitian vetiver, crushed cypress leaf, and sparkling grapefruit.",
    description:
      "A tailored aromatic signature evoking lush alpine mornings and sunlit Mediterranean groves.",
    fragrance_family: "Aromatic Woody",
    concentration: "Eau de Parfum",
    volume_ml: 100,
    price_inr: 5200,
    compare_at_price_inr: null,
    top_notes: ["Pink Grapefruit", "Green Mandarin", "Juniper Berry"],
    heart_notes: ["Cypress Leaf", "Clary Sage", "Geranium"],
    base_notes: ["Haitian Vetiver", "Oakmoss", "White Cedar"],
    gender_profile: "Masculine",
    longevity: "9–11 Hours",
    image_url:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1000&q=85",
    gallery_urls: [],
    is_featured: false,
    is_active: true,
    in_stock: true,
    sort_order: 5,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "prod-saffron-majlis",
    collection_id: "col-oud",
    collection_name: "Oud Collection",
    collection_slug: "oud-collection",
    name: "Saffron Majlis Extrait",
    slug: "saffron-majlis-extrait",
    sku: "RDW-OUD-002",
    short_description:
      "Royal Assam oud oil infused with red saffron threads and dark honey.",
    description:
      "Distilled for connoisseurs of Arabian perfumery, delivering an intoxicating trail of honeyed oud and warm myrrh.",
    fragrance_family: "Oriental Spiced Oud",
    concentration: "Oud Oil",
    volume_ml: 30,
    price_inr: 9400,
    compare_at_price_inr: null,
    top_notes: ["Red Saffron", "Bitter Almond", "Bergamot"],
    heart_notes: ["Assam Oud", "Wild Honey", "Turkish Rose"],
    base_notes: ["Myrrh", "Ambergris Accord", "Guaiac Wood"],
    gender_profile: "Unisex",
    longevity: "16+ Hours",
    image_url:
      "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=1000&q=85",
    gallery_urls: [],
    is_featured: false,
    is_active: true,
    in_stock: true,
    sort_order: 6,
    created_at: NOW,
    updated_at: NOW,
  },
];

export const HARDCODED_ENQUIRIES: Enquiry[] = [
  {
    id: "enq-001",
    enquiry_type: "distributor",
    full_name: "Aarav Mehta",
    email: "aarav@luxeretail.in",
    phone: "+91 98201 44512",
    company_name: "Luxe Retail Distributors",
    city: "Mumbai",
    country: "India",
    message:
      "Interested in becoming an authorized regional distributor for Maharashtra luxury retail counters.",
    status: "new",
    admin_notes: "",
    source: "website",
    created_at: "2026-02-01T09:30:00.000Z",
    updated_at: "2026-02-01T09:30:00.000Z",
  },
  {
    id: "enq-002",
    enquiry_type: "franchise",
    full_name: "Zoya Al-Mansoor",
    email: "zoya@emiratesboutiques.ae",
    phone: "+971 50 482 9103",
    company_name: "Al-Mansoor Boutiques",
    city: "Dubai",
    country: "UAE",
    message:
      "Looking to open a flagship REDWAN Perfume boutique franchise in a premium mall location.",
    status: "contacted",
    admin_notes: "Sent franchise deck and initial space guidelines.",
    source: "website",
    created_at: "2026-02-04T14:15:00.000Z",
    updated_at: "2026-02-04T16:00:00.000Z",
  },
  {
    id: "enq-003",
    enquiry_type: "product",
    full_name: "Rohan Kapoor",
    email: "rohan.kapoor@example.com",
    phone: "+91 99102 33890",
    company_name: "Kapoor Hospitality",
    city: "New Delhi",
    country: "India",
    product_id: "prod-obsidian-oud",
    product_name: "Obsidian Oud Royale",
    message:
      "Enquiring about bespoke corporate gifting sets featuring Obsidian Oud Royale (250 units).",
    status: "qualified",
    admin_notes: "Custom embossing requested; quote in progress.",
    source: "whatsapp",
    created_at: "2026-02-06T11:20:00.000Z",
    updated_at: "2026-02-06T12:10:00.000Z",
  },
];

export const INTERNATIONAL_HUBS = [
  {
    country: "Switzerland",
    flagCode: "CH",
    specialty: "Precision Aroma Chemistry & Fine Botanicals",
    description:
      "Swiss molecular perfumery labs providing ultra-pure aroma molecules and stringent IFRA compliance testing.",
    image_url:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=700&q=85",
  },
  {
    country: "Canada",
    flagCode: "CA",
    specialty: "North American Distribution & Formulation R&D",
    description:
      "Cold-maceration research and sustainable packaging engineering tailored for global retail resilience.",
    image_url:
      "https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=700&q=85",
  },
  {
    country: "France",
    flagCode: "FR",
    specialty: "Grasse Haute Parfumerie & Natural Absolutes",
    description:
      "Direct partnerships with heritage Grasse extraction houses for jasmine, centifolia rose, and iris butter.",
    image_url:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=700&q=85",
  },
  {
    country: "Australia",
    flagCode: "AU",
    specialty: "Rare Sandalwood & Botanical Distillations",
    description:
      "Ethically cultivated Australian sandalwood, eucalyptus, and native citrus oils with full traceability.",
    image_url:
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=700&q=85",
  },
];

export const BOUTIQUE_IMAGE_URL = "/images/redwan-kiosk.jpg";

export const VENDING_IMAGE_URL = "/images/redwan-vending.jpg";

export const CTA_BOTTLE_IMAGE_URL = "/images/redwan-bottle.jpg";
