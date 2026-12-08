import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth/admin-session";
import { createCollection, getCollections } from "@/lib/data/repository";
import { slugify } from "@/lib/utils";
import type { CollectionThemeAccent } from "@/types/database";

export async function GET() {
  try {
    const admin = await getCurrentAdmin();
    const collections = await getCollections({
      includeInactive: Boolean(admin),
    });
    return NextResponse.json({ collections });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to fetch collections.";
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
        { error: "Collection name must be at least 2 characters." },
        { status: 400 }
      );
    }

    const slug = slugify(String(body.slug || name));
    const created = await createCollection({
      name,
      slug,
      tagline: String(body.tagline || "").trim(),
      description: String(body.description || "").trim(),
      image_url: String(body.image_url || "").trim(),
      cloudinary_public_id: body.cloudinary_public_id ?? null,
      theme_accent: (body.theme_accent || "emerald") as CollectionThemeAccent,
      is_featured: Boolean(body.is_featured ?? true),
      is_active: Boolean(body.is_active ?? true),
      sort_order: Number(body.sort_order ?? 0),
    });

    return NextResponse.json({ collection: created }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to create collection.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
