import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Building2, CheckCircle2, Cpu, Store } from "lucide-react";
import { StorefrontLayout } from "@/components/storefront/StorefrontLayout";
import { EnquiryForm } from "@/components/storefront/EnquiryForm";
import {
  BOUTIQUE_IMAGE_URL,
  VENDING_IMAGE_URL,
} from "@/lib/data/hardcoded-seed";
import { getSiteSettings } from "@/lib/data/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Business Opportunities — Distributor & Franchise",
  description:
    "Grow with REDWAN Perfume. Explore high-margin Distributor and Luxury Kiosk Franchise opportunities.",
};

export default async function BusinessPage() {
  const settings = await getSiteSettings();

  return (
    <StorefrontLayout settings={settings}>
      <section className="border-b border-[#DCE4F0] bg-gradient-to-b from-white to-[#F2F6FC] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#0B2E8A]">
            B2B PARTNERSHIPS
          </p>
          <h1 className="mt-2 max-w-3xl font-serif text-4xl sm:text-6xl font-semibold text-[#0B1324]">
            Grow With REDWAN
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#52607A]">
            Join a fast-growing luxury fragrance house with iconic cobalt-blue
            brand identity, turnkey mall kiosk formats, and strong retail
            margins.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-14">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div
            id="distributor"
            className="scroll-mt-24 rounded-2xl border border-[#DCE4F0] bg-white p-6 sm:p-8 space-y-5 shadow-2xs"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2E8A] text-[#EBD2AF]">
              <Store className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#A67E4D]">
                WHOLESALE &amp; TERRITORY NETWORK
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#0B1324]">
                Distributor Opportunity
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#52607A]">
              Ideal for established retail distributors, department store
              suppliers, and regional luxury trade partners expanding into fine
              fragrances.
            </p>
            <ul className="space-y-2.5 text-sm text-[#26324A]">
              {[
                "Protected regional & national distribution territories",
                "Attractive tiered wholesale margins and tester support",
                "Complete POS displays, blotter kits, and launch assets",
                "Reliable inventory replenishment across 1000+ scent profiles",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B2E8A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            id="franchise"
            className="scroll-mt-24 rounded-2xl border border-[#DCE4F0] bg-white p-6 sm:p-8 space-y-5 shadow-2xs"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2E8A] text-[#EBD2AF]">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#A67E4D]">
                FLAGSHIP KIOSK &amp; BOUTIQUE RETAIL
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#0B1324]">
                Franchise Opportunity
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#52607A]">
              Launch a signature REDWAN Perfume mall kiosk or boutique featuring
              our recognizable royal cobalt blue, illuminated white shelving,
              and gold-embossed packaging.
            </p>
            <ul className="space-y-2.5 text-sm text-[#26324A]">
              {[
                "Turnkey kiosk & boutique architectural blueprints",
                "Fragrance consultant sales training & operational playbooks",
                "Curated opening stock across Signature, Oud & Premium lines",
                "Ongoing seasonal launches & brand marketing support",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B2E8A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Smart Vending Machine Feature Card */}
        <div
          id="vending"
          className="scroll-mt-24 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center rounded-3xl border border-[#DCE4F0] bg-[#06132B] p-6 sm:p-10 text-white shadow-lg"
        >
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0A1D42]">
              <img
                src={VENDING_IMAGE_URL}
                alt="REDWAN Smart Perfume Vending Machine"
                className="aspect-[4/4] w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#D8B282]">
              <Cpu className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D8B282]">
                24/7 AUTOMATED LUXURY RETAIL
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-white">
                Smart Perfume Vending Machine
              </h2>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-[#C8D4E8]">
              Deploy sleek, illuminated REDWAN automated vending machines in
              high-footfall venues. Customers browse 50 ml fragrances on the
              interactive touchscreen, pay via QR Code or Card, and collect
              their bottle in seconds—with zero staffing overhead.
            </p>
            <ul className="space-y-2.5 text-sm text-[#DCE6F7]">
              {[
                "24/7 unmanned operation with compact luxury footprint",
                "Touchscreen perfume selection + instant QR / contactless card payment",
                "Ideal for shopping malls, airports, luxury hotels, lounges & IT parks",
                "Real-time inventory tracking & direct stock replenishment from REDWAN",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B282]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href="/vending"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#D8B282] px-7 py-3.5 text-sm font-semibold text-[#06132B] hover:bg-[#CAA06C] transition-all active:scale-[0.98]"
              >
                View Full Vending Details
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div
          id="enquiry"
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start rounded-3xl border border-[#DCE4F0] bg-white p-6 sm:p-10 shadow-sm"
        >
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#0B2E8A]">
              START A CONVERSATION
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1324]">
              Request Partnership Deck
            </h2>
            <p className="text-sm leading-relaxed text-[#52607A]">
              Share your region and business profile below. Our partnership
              directors respond within 24 business hours — or connect directly
              via WhatsApp.
            </p>
            <div className="overflow-hidden rounded-2xl border border-[#DCE4F0]">
              <img
                src={BOUTIQUE_IMAGE_URL}
                alt="REDWAN Perfume Kiosk"
                className="aspect-[4/4] w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm settings={settings} defaultType="distributor" />
          </div>
        </div>
      </section>
    </StorefrontLayout>
  );
}
