import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth/admin-session";
import { getSiteSettings, updateSiteSettings } from "@/lib/data/repository";

export async function GET() {
  try {
    const settings = await getSiteSettings();
    return NextResponse.json({ settings });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to load site settings.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    if (body.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(body.email))) {
      return NextResponse.json(
        { error: "Please enter a valid contact email address." },
        { status: 400 }
      );
    }

    const updated = await updateSiteSettings(body);
    return NextResponse.json({ settings: updated });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to update site settings.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
