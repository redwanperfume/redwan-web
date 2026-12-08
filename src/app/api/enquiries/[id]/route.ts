import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth/admin-session";
import { deleteEnquiry, updateEnquiry } from "@/lib/data/repository";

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
    const updated = await updateEnquiry(id, {
      ...(body.status ? { status: body.status } : {}),
      ...(body.admin_notes !== undefined ? { admin_notes: body.admin_notes } : {}),
    });
    return NextResponse.json({ enquiry: updated });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to update enquiry.";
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
    await deleteEnquiry(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to delete enquiry.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
