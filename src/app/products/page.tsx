import React from "react";
import type { Metadata } from "next";
import { StorefrontLayout } from "@/components/storefront/StorefrontLayout";
import { ProductsCatalog } from "@/components/storefront/ProductsCatalog";
import {
  getCollections,
  getProducts,
  getSiteSettings,
} from "@/lib/data/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "All Products",
  description:
    "Browse all REDWAN Perfume fragrances and order directly via WhatsApp.",
};

export default async function ProductsPage() {
  const [settings, collections, products] = await Promise.all([
    getSiteSettings(),
    getCollections(),
    getProducts(),
  ]);

  return (
    <StorefrontLayout settings={settings}>
      <section className="border-b border-[#DCE4F0] bg-gradient-to-b from-white to-[#F2F6FC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#0B2E8A]">
            FRAGRANCE CATALOGUE
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-6xl font-semibold text-[#0B1324]">
            All Products
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#52607A]">
            Explore our complete range of fine perfumes. Filter by collection,
            concentration, or scent notes and order directly on WhatsApp.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <ProductsCatalog
          collections={collections}
          products={products}
          settings={settings}
        />
      </section>
    </StorefrontLayout>
  );
}
