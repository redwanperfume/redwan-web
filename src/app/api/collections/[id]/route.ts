import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth/admin-session";
import { deleteCollection, updateCollection } from "@/lib/data/repository";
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
    if (body.name && String(body.name).trim().length < 2) {
      return NextResponse.json(
        { error: "Collection name must be at least 2 characters." },
        { status: 400 }
      );
    }

    const updates = {
      ...body,
      ...(body.slug ? { slug: slugify(String(body.slug)) } : {}),
    };

    const updated = await updateCollection(id, updates);
    return NextResponse.json({ collection: updated });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to update collection.";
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
    await deleteCollection(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to delete collection.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
