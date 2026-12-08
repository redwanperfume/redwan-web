"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Database,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  Settings,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import type { AdminUser } from "@/types/database";

const ADMIN_NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/collections", label: "Collections", icon: FolderKanban },
  { href: "/admin/products", label: "Fragrances", icon: Sparkles },
  { href: "/admin/enquiries", label: "Enquiries", icon: MessageSquareText },
  { href: "/admin/settings", label: "Contact & Settings", icon: Settings },
];

interface AdminShellProps {
  admin: AdminUser;
  dataSourceMode: "supabase" | "setup";
  children: React.ReactNode;
}

export function AdminShell({
  admin,
  dataSourceMode,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      toast.success("Signed out of Admin CMS.");
      router.push("/admin/login");
      router.refresh();
    } catch {
      toast.error("Failed to sign out. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#06132B] text-white">
      <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
        <Link href="/admin" onClick={() => setSidebarOpen(false)}>
          <BrandLogo variant="light" compact />
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden rounded-lg p-1.5 text-[#A9BAD6] hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="px-4 py-4">
        <div className="rounded-xl border border-white/10 bg-[#0A1D42] p-3">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <Database className="h-3.5 w-3.5 text-[#D8B282]" />
            <span>
              {dataSourceMode === "supabase"
                ? "Live Supabase Connected"
                : "Setup Preview Mode"}
            </span>
          </div>
          <p className="mt-1 text-[11px] leading-snug text-[#94A6C4]">
            {dataSourceMode === "supabase"
              ? "Displaying and saving live database records only."
              : "Using showcase seed data until Supabase env keys are set."}
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-2">
        {ADMIN_NAV.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all",
                isActive
                  ? "bg-[#0B2E8A] text-white shadow-sm ring-1 ring-[#D8B282]/40"
                  : "text-[#C8D4E8] hover:bg-white/8 hover:text-white"
              )}
            >
              <Icon className={cn("h-4 w-4 shrink-0", isActive && "text-[#D8B282]")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4 space-y-2">
        <div className="px-2 py-1">
          <p className="truncate text-xs font-semibold text-white">
            {admin.full_name}
          </p>
          <p className="truncate text-[11px] text-[#94A6C4]">{admin.email}</p>
        </div>
        <Link
          href="/"
          target="_blank"
          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-[#C8D4E8] hover:bg-white/10 hover:text-white transition-colors"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          View Storefront
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-red-300 hover:bg-red-500/15 hover:text-red-200 transition-colors cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          {loggingOut ? "Signing out..." : "Sign Out"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F7FC] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-68 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-[#06132B]/60 backdrop-blur-xs"
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full">
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#DCE4F0] bg-white/95 px-4 sm:px-8 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden rounded-lg border border-[#DCE4F0] bg-[#F8FAFD] p-2 text-[#0B1324]"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B1324]">
              REDWAN CMS
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <Badge
              variant={dataSourceMode === "supabase" ? "success" : "cobalt"}
            >
              {dataSourceMode === "supabase" ? "Supabase Live" : "Setup Mode"}
            </Badge>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
