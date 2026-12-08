import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth/admin-session";
import { createEnquiry, getEnquiries } from "@/lib/data/repository";
import type { EnquiryType } from "@/types/database";

export async function GET() {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const enquiries = await getEnquiries();
    return NextResponse.json({ enquiries });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to load enquiries.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const full_name = String(body.full_name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const message = String(body.message || "").trim();

    if (full_name.length < 2) {
      return NextResponse.json(
        { error: "Please provide your full name." },
        { status: 400 }
      );
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }
    if (phone.length < 7) {
      return NextResponse.json(
        { error: "Please provide a valid phone or WhatsApp number." },
        { status: 400 }
      );
    }

    const created = await createEnquiry({
      enquiry_type: (body.enquiry_type || "partner") as EnquiryType,
      full_name,
      email,
      phone,
      company_name: String(body.company_name || "").trim(),
      city: String(body.city || "").trim(),
      country: String(body.country || "India").trim(),
      product_id: body.product_id ?? null,
      product_name: String(body.product_name || "").trim(),
      message,
      source: body.source === "whatsapp" ? "whatsapp" : "website",
    });

    return NextResponse.json({ enquiry: created }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to submit enquiry.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
