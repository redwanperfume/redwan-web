import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Award, Compass, Gem, Sparkles } from "lucide-react";
import { StorefrontLayout } from "@/components/storefront/StorefrontLayout";
import { BOUTIQUE_IMAGE_URL } from "@/lib/data/hardcoded-seed";
import { getSiteSettings } from "@/lib/data/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the heritage, perfumery philosophy, and global artistry behind REDWAN Perfume.",
};

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <StorefrontLayout settings={settings}>
      <section className="border-b border-[#DCE4F0] bg-gradient-to-b from-white to-[#F2F6FC] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#0B2E8A]">
                OUR HERITAGE
              </p>
              <h1 className="font-serif text-4xl sm:text-6xl font-semibold leading-[1.06] text-[#0B1324]">
                The Art of Fine Fragrance, Reimagined.
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-[#52607A]">
                REDWAN Perfume unites timeless Oriental perfumery traditions with
                modern global craftsmanship — curating a house of 1000+ expressive
                fragrances for both individual fragrance lovers and ambitious
                retail partners worldwide.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
                <Link
                  href="/collections"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#0B2E8A] px-6 text-sm font-semibold text-white hover:bg-[#082268] transition-colors"
                >
                  Explore Fragrances
                  <ArrowRight className="h-4 w-4 text-[#D8B282]" />
                </Link>
                <Link
                  href="/business"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#CBD6E6] bg-white px-6 text-sm font-semibold text-[#0B1324] hover:border-[#0B2E8A] hover:text-[#0B2E8A] transition-colors"
                >
                  Partner With Us
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[24px] border border-[#DCE4F0] shadow-xl shadow-[#0B2E8A]/10">
                <img
                  src={BOUTIQUE_IMAGE_URL}
                  alt="REDWAN Perfume Retail Kiosk"
                  className="aspect-[4/4] sm:aspect-[16/11] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#0B2E8A]">
            OUR PHILOSOPHY
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1324]">
            Four Pillars of REDWAN Craftsmanship
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Gem,
              title: "Rare Botanicals",
              body: "We source Grasse rose absolutes, aged Cambodian oud, Calabrian bergamot, and Australian sandalwood from trusted global estates.",
            },
            {
              icon: Sparkles,
              title: "Extended Maceration",
              body: "Every extrait and eau de parfum undergoes patient cold maceration to achieve deep harmony and 10–16 hour skin longevity.",
            },
            {
              icon: Award,
              title: "Global Standards",
              body: "All formulations adhere to strict IFRA safety standards and consistent luxury packaging quality across international markets.",
            },
            {
              icon: Compass,
              title: "B2C & B2B Growth",
              body: "Designed for seamless customer delight at retail kiosks and high-margin scalability for distributors and franchisees.",
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[#DCE4F0] bg-white p-6 space-y-3 shadow-2xs"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B2E8A] text-[#EBD2AF]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#0B1324]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#52607A]">
                  {pillar.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </StorefrontLayout>
  );
}
