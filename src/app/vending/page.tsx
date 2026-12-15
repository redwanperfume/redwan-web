import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Cpu,
  CreditCard,
  Plane,
  ShieldCheck,
  ShoppingBag,
  Store,
} from "lucide-react";
import { StorefrontLayout } from "@/components/storefront/StorefrontLayout";
import { EnquiryForm } from "@/components/storefront/EnquiryForm";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { VENDING_IMAGE_URL } from "@/lib/data/hardcoded-seed";
import { getSiteSettings } from "@/lib/data/repository";
import { buildWhatsAppUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Smart Perfume Vending Machine",
  description:
    "Deploy 24/7 automated REDWAN Smart Perfume Vending Machines in malls, airports, luxury hotels, and lounges.",
};

export default async function VendingDetailPage() {
  const settings = await getSiteSettings();
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `Hello ${settings.brand_name}, I would like full specifications and partnership pricing for the REDWAN Smart Perfume Vending Machine.`
  );

  return (
    <StorefrontLayout settings={settings}>
      {/* Hero Section */}
      <section className="border-b border-[#DCE4F0] bg-gradient-to-b from-white to-[#F2F6FC] py-12 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/business"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0B2E8A] hover:text-[#082268] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Business Opportunities
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4DFEE] bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B2E8A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D8B282]" />
                24/7 AUTOMATED LUXURY RETAIL
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] text-[#0B1324]">
                REDWAN Smart Perfume Vending Machine
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-[#52607A]">
                Turn high-footfall spaces into automated luxury fragrance
                boutiques. Our illuminated cobalt-blue smart vending unit lets
                shoppers select 50 ml Eau de Parfum on the touchscreen, pay via
                QR or contactless card, and collect instantly—24/7 with zero
                staff overhead.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
                <a
                  href="#vending-enquiry"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0B2E8A] px-7 py-3.5 text-sm font-semibold text-white shadow-sm shadow-[#0B2E8A]/20 hover:bg-[#082268] transition-all active:scale-[0.98]"
                >
                  Request Vending Proposal
                  <ArrowRight className="h-4 w-4 text-[#D8B282]" />
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#169C46] px-7 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#128139] transition-all active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp Vending Desk
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="w-full max-w-md lg:max-w-lg overflow-hidden rounded-[26px] border border-[#DCE4F0] bg-[#06132B] shadow-2xl shadow-[#0B2E8A]/15">
                <img
                  src={VENDING_IMAGE_URL}
                  alt="REDWAN Smart Perfume Vending Machine"
                  className="aspect-[4/4] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works — 3 Steps */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#0B2E8A]">
            CUSTOMER EXPERIENCE
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1324]">
            Effortless 3-Step Purchase
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              step: "01",
              icon: ShoppingBag,
              title: "Select Your Perfume",
              desc: "Customers explore curated 50 ml REDWAN Eau de Parfum options on the illuminated HD touchscreen.",
            },
            {
              step: "02",
              icon: CreditCard,
              title: "Pay by QR Code or Card",
              desc: "Fast, cashless checkout supporting UPI / QR code, Apple Pay, and contactless debit or credit cards.",
            },
            {
              step: "03",
              icon: Cpu,
              title: "Collect Instantly",
              desc: "Smooth automated elevator dispensing delivers the sealed 50 ml bottle safely into the illuminated tray.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-[#DCE4F0] bg-white p-6 space-y-3 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF3FA] text-[#0B2E8A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-serif text-2xl font-semibold text-[#CBD6E6]">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#0B1324]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#52607A]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Partner Benefits & Ideal Venues */}
      <section className="bg-[#06132B] text-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D8B282]">
                BUILT FOR HIGH ROI
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
                Why Invest in REDWAN Smart Vending
              </h2>
              <ul className="space-y-3.5 text-sm text-[#D6E1F2]">
                {[
                  "24/7 automated revenue with zero retail staff salary overhead",
                  "Compact luxury footprint designed to stand out in premium corridors",
                  "LED-illuminated showcase display with signature royal-blue branding",
                  "Cloud-connected inventory monitoring & direct stock replenishment",
                  "Full installation guidance, warranty & brand marketing support",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B282]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Store,
                  title: "Shopping Malls",
                  desc: "High-traffic atriums, cinema corridors & luxury retail zones",
                },
                {
                  icon: Plane,
                  title: "Airports & Lounges",
                  desc: "Duty-free style impulse gifting for international travelers",
                },
                {
                  icon: Building2,
                  title: "Hotels & Resorts",
                  desc: "24/7 lobby convenience for executive & leisure guests",
                },
                {
                  icon: ShieldCheck,
                  title: "Corporate & IT Parks",
                  desc: "Premium everyday fragrance access for modern campuses",
                },
              ].map((venue) => {
                const Icon = venue.icon;
                return (
                  <div
                    key={venue.title}
                    className="rounded-2xl border border-white/10 bg-[#0A1D42] p-5 space-y-2"
                  >
                    <Icon className="h-5 w-5 text-[#D8B282]" />
                    <h3 className="font-serif text-xl font-semibold text-white">
                      {venue.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#A9BAD6]">
                      {venue.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Vending Enquiry Form */}
      <section
        id="vending-enquiry"
        className="scroll-mt-24 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
      >
        <div className="rounded-3xl border border-[#DCE4F0] bg-white p-6 sm:p-10 shadow-sm space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#0B2E8A]">
              PARTNER WITH US
            </p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1324]">
              Enquire for Smart Vending Placement
            </h2>
            <p className="mt-2 text-sm text-[#52607A]">
              Share your city, target venue, or number of machines. Our vending
              partnership desk will respond within 24 hours.
            </p>
          </div>

          <EnquiryForm settings={settings} defaultType="vending" />
        </div>
      </section>
    </StorefrontLayout>
  );
}
