import React from "react";
import { Navbar } from "@/components/storefront/Navbar";
import { Footer } from "@/components/storefront/Footer";
import { FloatingWhatsApp } from "@/components/storefront/FloatingWhatsApp";
import type { SiteSettings } from "@/types/database";

interface StorefrontLayoutProps {
  settings: SiteSettings;
  children: React.ReactNode;
}

export function StorefrontLayout({ settings, children }: StorefrontLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFD]">
      <Navbar settings={settings} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
      <FloatingWhatsApp settings={settings} />
    </div>
  );
}
