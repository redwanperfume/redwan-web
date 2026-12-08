import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth/admin-session";
import { deleteProduct, updateProduct } from "@/lib/data/repository";
import { slugify } from "@/lib/utils";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    const body = await request.json();

    const parseNotes = (val: unknown): string[] | undefined => {
      if (val === undefined) return undefined;
      if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
      if (typeof val === "string") {
        return val
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
      }
      return [];
    };

    const updates = {
      ...body,
      ...(body.slug ? { slug: slugify(String(body.slug)) } : {}),
      ...(body.top_notes !== undefined ? { top_notes: parseNotes(body.top_notes) } : {}),
      ...(body.heart_notes !== undefined ? { heart_notes: parseNotes(body.heart_notes) } : {}),
      ...(body.base_notes !== undefined ? { base_notes: parseNotes(body.base_notes) } : {}),
      ...(body.price_inr === "" ? { price_inr: null } : {}),
      ...(body.compare_at_price_inr === "" ? { compare_at_price_inr: null } : {}),
    };

    const updated = await updateProduct(id, updates);
    return NextResponse.json({ product: updated });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to update fragrance.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    await deleteProduct(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to delete fragrance.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
