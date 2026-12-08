import crypto from "crypto";
import { cookies } from "next/headers";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  createSupabaseAdminClient,
  createSupabaseServerClient,
} from "@/lib/supabase/server";
import type { AdminUser } from "@/types/database";

const DEMO_COOKIE_NAME = "redwan_admin_session";

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    "redwan-perfume-setup-mode-session-secret-2026"
  );
}

function signDemoToken(email: string): string {
  const payload = Buffer.from(
    JSON.stringify({ email, exp: Date.now() + 1000 * 60 * 60 * 24 * 7 })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

function verifyDemoToken(token: string): { email: string } | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expected = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
  if (sig !== expected) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as { email: string; exp: number };
    if (Date.now() > parsed.exp) return null;
    return { email: parsed.email };
  } catch {
    return null;
  }
}

export async function getCurrentAdmin(): Promise<AdminUser | null> {
  if (!isSupabaseConfigured()) {
    const cookieStore = await cookies();
    const token = cookieStore.get(DEMO_COOKIE_NAME)?.value;
    if (!token) return null;
    const verified = verifyDemoToken(token);
    if (!verified) return null;
    return {
      id: "demo-admin",
      email: verified.email,
      full_name: "REDWAN Admin",
      role: "super_admin",
      mode: "demo",
    };
  }

  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;

    const adminClient = createSupabaseAdminClient() ?? supabase;
    const { data: profile } = await adminClient
      .from("admin_profiles")
      .select("id, email, full_name, role, is_active")
      .eq("id", user.id)
      .eq("is_active", true)
      .maybeSingle();

    if (!profile) return null;

    return {
      id: profile.id,
      email: profile.email,
      full_name: profile.full_name,
      role: profile.role as "super_admin" | "editor",
      mode: "supabase",
    };
  } catch {
    return null;
  }
}

export async function loginAdmin(
  email: string,
  password: string
): Promise<{ user: AdminUser } | { error: string }> {
  const normalizedEmail = email.trim().toLowerCase();

  if (!isSupabaseConfigured()) {
    const expectedEmail = (
      process.env.ADMIN_DEMO_EMAIL || "admin@redwanperfume.in"
    ).toLowerCase();
    const expectedPassword = process.env.ADMIN_DEMO_PASSWORD || "Redwan@2026!";

    if (normalizedEmail !== expectedEmail || password !== expectedPassword) {
      return {
        error: "Invalid admin credentials. Please check your email and password.",
      };
    }

    const token = signDemoToken(expectedEmail);
    const cookieStore = await cookies();
    cookieStore.set(DEMO_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return {
      user: {
        id: "demo-admin",
        email: expectedEmail,
        full_name: "REDWAN Admin",
        role: "super_admin",
        mode: "demo",
      },
    };
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: normalizedEmail,
    password,
  });

  if (error || !data.user) {
    return {
      error: error?.message || "Invalid email or password.",
    };
  }

  const adminClient = createSupabaseAdminClient() ?? supabase;
  const { data: profile, error: profileError } = await adminClient
    .from("admin_profiles")
    .select("id, email, full_name, role, is_active")
    .eq("id", data.user.id)
    .eq("is_active", true)
    .maybeSingle();

  if (profileError) {
    await supabase.auth.signOut();
    return {
      error: `Admin profile lookup failed: ${profileError.message}`,
    };
  }

  if (!profile) {
    await supabase.auth.signOut();
    return {
      error:
        "Access denied. This account does not have active Admin privileges in admin_profiles.",
    };
  }

  return {
    user: {
      id: profile.id,
      email: profile.email,
      full_name: profile.full_name,
      role: profile.role as "super_admin" | "editor",
      mode: "supabase",
    },
  };
}

export async function logoutAdmin(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(DEMO_COOKIE_NAME);

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createSupabaseServerClient();
      await supabase.auth.signOut();
    } catch {
      // Ignore signout errors
    }
  }
}
