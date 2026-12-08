import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth/admin-session";
import { createProduct, getProducts } from "@/lib/data/repository";
import { slugify } from "@/lib/utils";
import type { FragranceConcentration, GenderProfile } from "@/types/database";

export async function GET() {
  try {
    const admin = await getCurrentAdmin();
    const products = await getProducts({ includeInactive: Boolean(admin) });
    return NextResponse.json({ products });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to fetch fragrances.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const name = String(body.name || "").trim();
    if (name.length < 2) {
      return NextResponse.json(
        { error: "Fragrance name must be at least 2 characters." },
        { status: 400 }
      );
    }

    const parseNotes = (val: unknown): string[] => {
      if (Array.isArray(val)) {
        return val.map((v) => String(v).trim()).filter(Boolean);
      }
      if (typeof val === "string") {
        return val
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
      }
      return [];
    };

    const created = await createProduct({
      collection_id: body.collection_id || null,
      name,
      slug: slugify(String(body.slug || name)),
      sku: body.sku ? String(body.sku).trim() : null,
      short_description: String(body.short_description || "").trim(),
      description: String(body.description || "").trim(),
      fragrance_family: String(body.fragrance_family || "Woody Oriental").trim(),
      concentration: (body.concentration || "Eau de Parfum") as FragranceConcentration,
      volume_ml: Math.max(5, Number(body.volume_ml || 50)),
      price_inr:
        body.price_inr !== "" && body.price_inr != null
          ? Number(body.price_inr)
          : null,
      compare_at_price_inr:
        body.compare_at_price_inr !== "" && body.compare_at_price_inr != null
          ? Number(body.compare_at_price_inr)
          : null,
      top_notes: parseNotes(body.top_notes),
      heart_notes: parseNotes(body.heart_notes),
      base_notes: parseNotes(body.base_notes),
      gender_profile: (body.gender_profile || "Unisex") as GenderProfile,
      longevity: String(body.longevity || "10–12 Hours").trim(),
      image_url: String(body.image_url || "").trim(),
      cloudinary_public_id: body.cloudinary_public_id ?? null,
      gallery_urls: Array.isArray(body.gallery_urls) ? body.gallery_urls : [],
      is_featured: Boolean(body.is_featured ?? false),
      is_active: Boolean(body.is_active ?? true),
      in_stock: Boolean(body.in_stock ?? true),
      sort_order: Number(body.sort_order ?? 0),
    });

    return NextResponse.json({ product: created }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to create fragrance.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
