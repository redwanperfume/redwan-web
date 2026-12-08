"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Lock, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface AdminLoginFormProps {
  isLiveSupabase: boolean;
}

export function AdminLoginForm({ isLiveSupabase }: AdminLoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState(
    isLiveSupabase ? "" : "admin@redwanperfume.in"
  );
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter both your admin email and password.");
      toast.error("Please enter both your admin email and password.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();
      if (!res.ok) {
        const msg = data.error || "Invalid credentials.";
        setError(msg);
        toast.error(msg);
        return;
      }

      toast.success("Welcome back to REDWAN Admin CMS.");
      router.push("/admin");
      router.refresh();
    } catch {
      const msg = "Network error while signing in. Please try again.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#06132B] via-[#091D42] to-[#0B2E8A] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center space-y-3">
          <BrandLogo variant="light" />
          <p className="text-xs uppercase tracking-[0.26em] text-[#D8B282]">
            ADMINISTRATION PORTAL
          </p>
        </div>

        <div className="rounded-2xl border border-white/15 bg-white p-7 sm:p-8 shadow-2xl">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B2E8A] text-[#EBD2AF]">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-serif text-2xl font-semibold text-[#0B1324]">
                Admin Sign In
              </h1>
              <p className="text-xs text-[#52607A]">
                {isLiveSupabase
                  ? "Sign in with your Supabase Admin account"
                  : "Manage collections, fragrances, enquiries & contact settings"}
              </p>
            </div>
          </div>

          {error && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Admin Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@redwanperfume.in"
              required
            />
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              required
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={loading}
              className="mt-2"
            >
              Sign In to CMS
            </Button>
          </form>

          {!isLiveSupabase && (
            <div className="mt-6 rounded-xl border border-[#DCE4F0] bg-[#F4F7FC] p-3.5 text-xs text-[#26324A] space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-[#0B2E8A]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0B2E8A]" />
                Setup Mode Credentials
              </div>
              <p>
                Email: <code className="font-semibold">admin@redwanperfume.in</code>
              </p>
              <p>
                Password: <code className="font-semibold">Redwan@2026!</code>
              </p>
            </div>
          )}
        </div>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C8D4E8] hover:text-[#D8B282] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
