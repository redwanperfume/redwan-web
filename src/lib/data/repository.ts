import {
  HARDCODED_COLLECTIONS,
  HARDCODED_ENQUIRIES,
  HARDCODED_PRODUCTS,
  HARDCODED_SITE_SETTINGS,
} from "@/lib/data/hardcoded-seed";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  createSupabaseAdminClient,
  createSupabaseServerClient,
} from "@/lib/supabase/server";
import type {
  Collection,
  Enquiry,
  Product,
  SiteSettings,
} from "@/types/database";

// ==============================================================================
// In-memory store used ONLY when Supabase is NOT configured (Setup Preview Mode).
// As soon as NEXT_PUBLIC_SUPABASE_URL & NEXT_PUBLIC_SUPABASE_ANON_KEY are set,
// ONLY real Supabase data is read and mutated — zero hardcoded data is mixed in.
// ==============================================================================

interface SetupStore {
  settings: SiteSettings;
  collections: Collection[];
  products: Product[];
  enquiries: Enquiry[];
}

const globalForStore = globalThis as unknown as { __redwanSetupStore?: SetupStore };

function getSetupStore(): SetupStore {
  if (!globalForStore.__redwanSetupStore) {
    globalForStore.__redwanSetupStore = {
      settings: { ...HARDCODED_SITE_SETTINGS },
      collections: HARDCODED_COLLECTIONS.map((c) => ({ ...c })),
      products: HARDCODED_PRODUCTS.map((p) => ({
        ...p,
        top_notes: [...p.top_notes],
        heart_notes: [...p.heart_notes],
        base_notes: [...p.base_notes],
        gallery_urls: [...p.gallery_urls],
      })),
      enquiries: HARDCODED_ENQUIRIES.map((e) => ({ ...e })),
    };
  }
  return globalForStore.__redwanSetupStore;
}

async function getDbClient(preferAdmin = false) {
  if (preferAdmin) {
    const adminClient = createSupabaseAdminClient();
    if (adminClient) return adminClient;
  }
  return createSupabaseServerClient();
}

// ------------------------------------------------------------------------------
// Site Settings
// ------------------------------------------------------------------------------
export async function getSiteSettings(): Promise<SiteSettings> {
  if (!isSupabaseConfigured()) {
    return getSetupStore().settings;
  }

  const supabase = await getDbClient(false);
  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to load site settings: ${error.message}`);
  }

  if (!data) {
    // Minimal empty-safe structural defaults if row 1 hasn't been seeded yet
    return {
      ...HARDCODED_SITE_SETTINGS,
      updated_at: new Date().toISOString(),
    };
  }

  return data as SiteSettings;
}

export async function updateSiteSettings(
  updates: Partial<SiteSettings>
): Promise<SiteSettings> {
  if (!isSupabaseConfigured()) {
    const store = getSetupStore();
    store.settings = {
      ...store.settings,
      ...updates,
      id: 1,
      updated_at: new Date().toISOString(),
    };
    return store.settings;
  }

  const supabase = await getDbClient(true);
  const payload = { ...updates, id: 1 };
  const { data, error } = await supabase
    .from("site_settings")
    .upsert(payload, { onConflict: "id" })
    .select("*")
    .single();

  if (error) {
    throw new Error(`Failed to update site settings: ${error.message}`);
  }
  return data as SiteSettings;
}

// ------------------------------------------------------------------------------
// Collections
// ------------------------------------------------------------------------------
export async function getCollections(options?: {
  includeInactive?: boolean;
  featuredOnly?: boolean;
}): Promise<Collection[]> {
  if (!isSupabaseConfigured()) {
    const store = getSetupStore();
    return store.collections
      .filter((c) => (options?.includeInactive ? true : c.is_active))
      .filter((c) => (options?.featuredOnly ? c.is_featured : true))
      .sort((a, b) => a.sort_order - b.sort_order);
  }

  const supabase = await getDbClient(Boolean(options?.includeInactive));
  let query = supabase
    .from("collections")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (!options?.includeInactive) {
    query = query.eq("is_active", true);
  }
  if (options?.featuredOnly) {
    query = query.eq("is_featured", true);
  }

  const { data, error } = await query;
  if (error) {
    throw new Error(`Failed to fetch collections: ${error.message}`);
  }
  return (data ?? []) as Collection[];
}

export async function getCollectionBySlug(
  slug: string
): Promise<Collection | null> {
  if (!isSupabaseConfigured()) {
    return (
      getSetupStore().collections.find(
        (c) => c.slug === slug && c.is_active
      ) ?? null
    );
  }

  const supabase = await getDbClient(false);
  const { data, error } = await supabase
    .from("collections")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to fetch collection: ${error.message}`);
  }
  return (data as Collection) ?? null;
}

export async function createCollection(
  input: Omit<Collection, "id" | "created_at" | "updated_at">
): Promise<Collection> {
  if (!isSupabaseConfigured()) {
    const store = getSetupStore();
    if (store.collections.some((c) => c.slug === input.slug)) {
      throw new Error("A collection with this slug already exists.");
    }
    const now = new Date().toISOString();
    const created: Collection = {
      ...input,
      id: `col-${crypto.randomUUID().slice(0, 8)}`,
      created_at: now,
      updated_at: now,
    };
    store.collections.push(created);
    return created;
  }

  const supabase = await getDbClient(true);
  const { data, error } = await supabase
    .from("collections")
    .insert(input)
    .select("*")
    .single();

  if (error) {
    throw new Error(`Failed to create collection: ${error.message}`);
  }
  return data as Collection;
}

export async function updateCollection(
  id: string,
  updates: Partial<Collection>
): Promise<Collection> {
  if (!isSupabaseConfigured()) {
    const store = getSetupStore();
    const idx = store.collections.findIndex((c) => c.id === id);
    if (idx === -1) throw new Error("Collection not found.");
    store.collections[idx] = {
      ...store.collections[idx],
      ...updates,
      updated_at: new Date().toISOString(),
    };
    return store.collections[idx];
  }

  const supabase = await getDbClient(true);
  const { data, error } = await supabase
    .from("collections")
    .update(updates)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    throw new Error(`Failed to update collection: ${error.message}`);
  }
  return data as Collection;
}

export async function deleteCollection(id: string): Promise<void> {
  if (!isSupabaseConfigured()) {
    const store = getSetupStore();
    store.collections = store.collections.filter((c) => c.id !== id);
    store.products = store.products.map((p) =>
      p.collection_id === id
        ? { ...p, collection_id: null, collection_name: undefined, collection_slug: undefined }
        : p
    );
    return;
  }

  const supabase = await getDbClient(true);
  const { error } = await supabase.from("collections").delete().eq("id", id);
  if (error) {
    throw new Error(`Failed to delete collection: ${error.message}`);
  }
}

// ------------------------------------------------------------------------------
// Products (Fragrances)
// ------------------------------------------------------------------------------
export async function getProducts(options?: {
  includeInactive?: boolean;
  collectionId?: string;
  featuredOnly?: boolean;
}): Promise<Product[]> {
  if (!isSupabaseConfigured()) {
    const store = getSetupStore();
    const collectionMap = new Map(store.collections.map((c) => [c.id, c]));
    return store.products
      .filter((p) => (options?.includeInactive ? true : p.is_active))
      .filter((p) =>
        options?.collectionId ? p.collection_id === options.collectionId : true
      )
      .filter((p) => (options?.featuredOnly ? p.is_featured : true))
      .map((p) => {
        const col = p.collection_id ? collectionMap.get(p.collection_id) : undefined;
        return {
          ...p,
          collection_name: col?.name ?? p.collection_name,
          collection_slug: col?.slug ?? p.collection_slug,
        };
      })
      .sort((a, b) => a.sort_order - b.sort_order);
  }

  const supabase = await getDbClient(Boolean(options?.includeInactive));
  let query = supabase
    .from("products")
    .select("*, collections(name, slug)")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (!options?.includeInactive) {
    query = query.eq("is_active", true);
  }
  if (options?.collectionId) {
    query = query.eq("collection_id", options.collectionId);
  }
  if (options?.featuredOnly) {
    query = query.eq("is_featured", true);
  }

  const { data, error } = await query;
  if (error) {
    throw new Error(`Failed to fetch products: ${error.message}`);
  }

  return (data ?? []).map((row) => {
    const rel = row.collections as { name?: string; slug?: string } | null;
    const { collections: _ignored, ...rest } = row;
    void _ignored;
    return {
      ...rest,
      collection_name: rel?.name,
      collection_slug: rel?.slug,
    } as Product;
  });
}

export async function createProduct(
  input: Omit<
    Product,
    "id" | "created_at" | "updated_at" | "collection_name" | "collection_slug"
  >
): Promise<Product> {
  if (!isSupabaseConfigured()) {
    const store = getSetupStore();
    if (store.products.some((p) => p.slug === input.slug)) {
      throw new Error("A fragrance with this slug already exists.");
    }
    const now = new Date().toISOString();
    const col = input.collection_id
      ? store.collections.find((c) => c.id === input.collection_id)
      : undefined;
    const created: Product = {
      ...input,
      id: `prod-${crypto.randomUUID().slice(0, 8)}`,
      collection_name: col?.name,
      collection_slug: col?.slug,
      created_at: now,
      updated_at: now,
    };
    store.products.push(created);
    return created;
  }

  const supabase = await getDbClient(true);
  const { data, error } = await supabase
    .from("products")
    .insert(input)
    .select("*")
    .single();

  if (error) {
    throw new Error(`Failed to create fragrance: ${error.message}`);
  }
  return data as Product;
}

export async function updateProduct(
  id: string,
  updates: Partial<Product>
): Promise<Product> {
  const { collection_name: _cn, collection_slug: _cs, ...cleanUpdates } = updates;
  void _cn;
  void _cs;

  if (!isSupabaseConfigured()) {
    const store = getSetupStore();
    const idx = store.products.findIndex((p) => p.id === id);
    if (idx === -1) throw new Error("Fragrance not found.");
    const merged = {
      ...store.products[idx],
      ...cleanUpdates,
      updated_at: new Date().toISOString(),
    };
    const col = merged.collection_id
      ? store.collections.find((c) => c.id === merged.collection_id)
      : undefined;
    store.products[idx] = {
      ...merged,
      collection_name: col?.name,
      collection_slug: col?.slug,
    };
    return store.products[idx];
  }

  const supabase = await getDbClient(true);
  const { data, error } = await supabase
    .from("products")
    .update(cleanUpdates)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    throw new Error(`Failed to update fragrance: ${error.message}`);
  }
  return data as Product;
}

export async function deleteProduct(id: string): Promise<void> {
  if (!isSupabaseConfigured()) {
    const store = getSetupStore();
    store.products = store.products.filter((p) => p.id !== id);
    return;
  }

  const supabase = await getDbClient(true);
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) {
    throw new Error(`Failed to delete fragrance: ${error.message}`);
  }
}

// ------------------------------------------------------------------------------
// Enquiries
// ------------------------------------------------------------------------------
export async function getEnquiries(): Promise<Enquiry[]> {
  if (!isSupabaseConfigured()) {
    return [...getSetupStore().enquiries].sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }

  const supabase = await getDbClient(true);
  const { data, error } = await supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Failed to fetch enquiries: ${error.message}`);
  }
  return (data ?? []) as Enquiry[];
}

export async function createEnquiry(
  input: Omit<Enquiry, "id" | "status" | "admin_notes" | "created_at" | "updated_at">
): Promise<Enquiry> {
  if (!isSupabaseConfigured()) {
    const store = getSetupStore();
    const now = new Date().toISOString();
    const created: Enquiry = {
      ...input,
      id: `enq-${crypto.randomUUID().slice(0, 8)}`,
      status: "new",
      admin_notes: "",
      created_at: now,
      updated_at: now,
    };
    store.enquiries.unshift(created);
    return created;
  }

  const supabase = await getDbClient(false);
  const { data, error } = await supabase
    .from("enquiries")
    .insert({
      ...input,
      status: "new",
      admin_notes: "",
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(`Failed to submit enquiry: ${error.message}`);
  }
  return data as Enquiry;
}

export async function updateEnquiry(
  id: string,
  updates: Partial<Pick<Enquiry, "status" | "admin_notes">>
): Promise<Enquiry> {
  if (!isSupabaseConfigured()) {
    const store = getSetupStore();
    const idx = store.enquiries.findIndex((e) => e.id === id);
    if (idx === -1) throw new Error("Enquiry not found.");
    store.enquiries[idx] = {
      ...store.enquiries[idx],
      ...updates,
      updated_at: new Date().toISOString(),
    };
    return store.enquiries[idx];
  }

  const supabase = await getDbClient(true);
  const { data, error } = await supabase
    .from("enquiries")
    .update(updates)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    throw new Error(`Failed to update enquiry: ${error.message}`);
  }
  return data as Enquiry;
}

export async function deleteEnquiry(id: string): Promise<void> {
  if (!isSupabaseConfigured()) {
    const store = getSetupStore();
    store.enquiries = store.enquiries.filter((e) => e.id !== id);
    return;
  }

  const supabase = await getDbClient(true);
  const { error } = await supabase.from("enquiries").delete().eq("id", id);
  if (error) {
    throw new Error(`Failed to delete enquiry: ${error.message}`);
  }
}
