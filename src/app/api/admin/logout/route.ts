import { NextResponse } from "next/server";
import { logoutAdmin } from "@/lib/auth/admin-session";

export async function POST() {
  await logoutAdmin();
  return NextResponse.json({ success: true });
}
