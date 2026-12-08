"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";
import type { SiteSettings } from "@/types/database";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/collections", label: "Collections" },
  { href: "/products", label: "Products" },
  { href: "/business", label: "Business" },
];

interface NavbarProps {
  settings: SiteSettings;
}

export function Navbar({ settings: _settings }: NavbarProps) {
  void _settings;
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#DCE4F0]/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-18 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="focus:outline-none">
            <BrandLogo variant="dark" compact />
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative py-1 text-sm font-medium transition-colors",
                    isActive
                      ? "text-[#0B2E8A]"
                      : "text-[#52607A] hover:text-[#0B2E8A]"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[#0B2E8A]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <Link
              href="/enquiry"
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#0B2E8A] px-6 text-xs font-semibold tracking-wide text-white transition-all hover:bg-[#082268] shadow-sm shadow-[#0B2E8A]/20"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-[#DCE4F0] bg-[#F8FAFD] text-[#0B1324]"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Full-Height Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex h-dvh flex-col bg-white md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Top Bar */}
          <div className="flex h-18 shrink-0 items-center justify-between border-b border-[#DCE4F0] px-4">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="focus:outline-none"
            >
              <BrandLogo variant="dark" compact />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE4F0] bg-[#F8FAFD] text-[#0B1324]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Middle Links */}
          <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-2">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center rounded-xl px-4 py-3.5 text-base font-medium transition-colors",
                    isActive
                      ? "bg-[#0B2E8A] text-white"
                      : "text-[#0B1324] hover:bg-[#EEF3FA]"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Bottom Anchored Contact Us CTA */}
          <div className="shrink-0 border-t border-[#DCE4F0] bg-[#F8FAFD] p-4 pb-6">
            <Link
              href="/enquiry"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#0B2E8A] px-6 text-sm font-semibold text-white shadow-md shadow-[#0B2E8A]/20 hover:bg-[#082268] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
