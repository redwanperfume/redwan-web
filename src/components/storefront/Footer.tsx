"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import type { SiteSettings } from "@/types/database";

interface FooterProps {
  settings: SiteSettings;
}

interface AccordionSectionProps {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

function FooterAccordion({
  title,
  isOpen,
  onToggle,
  children,
}: AccordionSectionProps) {
  return (
    <div className="border-b border-white/10 pb-3 md:border-none md:pb-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between py-2 text-left md:pointer-events-none md:py-0"
      >
        <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-white">
          {title}
        </h4>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-[#D8B282] transition-transform duration-200 md:hidden",
            isOpen && "rotate-180"
          )}
        />
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-200 md:mt-3 md:block",
          isOpen ? "mt-2.5 block" : "hidden"
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function Footer({ settings }: FooterProps) {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggle = (key: string) => {
    setOpenSection((prev) => (prev === key ? null : key));
  };

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    settings.whatsapp_default_message
  );

  return (
    <footer className="bg-[#06132B] text-[#C8D4E8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-6 md:gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4 space-y-4 pb-4 border-b border-white/10 md:border-none md:pb-0">
            <BrandLogo variant="light" />
            <p className="max-w-xs text-sm leading-relaxed text-[#94A6C4]">
              {settings.brand_tagline} Fine luxury fragrances crafted for
              individual connoisseurs and global retail partners.
            </p>
            <div className="pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#169C46]/45 bg-[#169C46]/15 px-4 py-2 text-xs font-semibold text-[#77E69E] hover:bg-[#169C46] hover:text-white transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Explore (B2C) */}
          <div className="md:col-span-2">
            <FooterAccordion
              title="Explore"
              isOpen={openSection === "explore"}
              onToggle={() => toggle("explore")}
            >
              <ul className="space-y-2.5 text-sm text-[#94A6C4]">
                <li>
                  <Link href="/" className="hover:text-[#D8B282] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[#D8B282] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections"
                    className="hover:text-[#D8B282] transition-colors"
                  >
                    Collections
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products"
                    className="hover:text-[#D8B282] transition-colors"
                  >
                    Products
                  </Link>
                </li>
                <li>
                  <Link
                    href="/enquiry"
                    className="hover:text-[#D8B282] transition-colors"
                  >
                    Concierge Enquiry
                  </Link>
                </li>
              </ul>
            </FooterAccordion>
          </div>

          {/* Business (B2B) */}
          <div className="md:col-span-2">
            <FooterAccordion
              title="Business"
              isOpen={openSection === "business"}
              onToggle={() => toggle("business")}
            >
              <ul className="space-y-2.5 text-sm text-[#94A6C4]">
                <li>
                  <Link
                    href="/business#distributor"
                    className="hover:text-[#D8B282] transition-colors"
                  >
                    Distributor Opportunity
                  </Link>
                </li>
                <li>
                  <Link
                    href="/business#franchise"
                    className="hover:text-[#D8B282] transition-colors"
                  >
                    Franchise Kiosk
                  </Link>
                </li>
                <li>
                  <Link
                    href="/vending"
                    className="hover:text-[#D8B282] transition-colors"
                  >
                    Smart Vending Machine
                  </Link>
                </li>
                <li>
                  <Link
                    href="/enquiry"
                    className="hover:text-[#D8B282] transition-colors"
                  >
                    Bulk &amp; Gifting
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="hover:text-[#D8B282] transition-colors"
                  >
                    Admin Portal
                  </Link>
                </li>
              </ul>
            </FooterAccordion>
          </div>

          {/* Contact */}
          <div className="md:col-span-2">
            <FooterAccordion
              title="Contact"
              isOpen={openSection === "contact"}
              onToggle={() => toggle("contact")}
            >
              <ul className="space-y-2.5 text-sm text-[#94A6C4]">
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B282]" />
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                    className="hover:text-white transition-colors"
                  >
                    {settings.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B282]" />
                  <a
                    href={`mailto:${settings.email}`}
                    className="break-all hover:text-white transition-colors"
                  >
                    {settings.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B282]" />
                  <span>{settings.city_country}</span>
                </li>
              </ul>
            </FooterAccordion>
          </div>

          {/* Follow Us */}
          <div className="md:col-span-2 space-y-3 pt-1 md:pt-0">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Follow Us
            </h4>
            <div className="flex items-center gap-2.5 pt-1">
              {settings.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#C8D4E8] hover:border-[#D8B282] hover:text-[#D8B282] transition-colors"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              )}
              {settings.youtube_url && (
                <a
                  href={settings.youtube_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#C8D4E8] hover:border-[#D8B282] hover:text-[#D8B282] transition-colors"
                >
                  <Youtube className="h-4 w-4" />
                </a>
              )}
              {settings.linkedin_url && (
                <a
                  href={settings.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#C8D4E8] hover:border-[#D8B282] hover:text-[#D8B282] transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#C8D4E8] hover:border-[#169C46] hover:text-[#77E69E] transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
            <p className="pt-1 text-xs text-[#7084A6]">{settings.business_hours}</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#7084A6]">
          <p>© {new Date().getFullYear()} {settings.brand_name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
