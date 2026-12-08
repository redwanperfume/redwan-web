import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { StorefrontLayout } from "@/components/storefront/StorefrontLayout";
import { EmptyState } from "@/components/ui/EmptyState";
import { getCollections, getSiteSettings } from "@/lib/data/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore REDWAN Perfume's Signature, Oud, and Premium luxury fragrance collections.",
};

export default async function CollectionsPage() {
  const [settings, collections] = await Promise.all([
    getSiteSettings(),
    getCollections(),
  ]);

  return (
    <StorefrontLayout settings={settings}>
      <section className="border-b border-[#DCE4F0] bg-gradient-to-b from-white to-[#F2F6FC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#0B2E8A]">
              OUR COLLECTIONS
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-6xl font-semibold text-[#0B1324]">
              Signature Collections
            </h1>
            <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#52607A]">
              Select a curated fragrance house below to explore its dedicated
              creations.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-[#CBD6E6] bg-white px-6 text-xs font-semibold text-[#0B1324] hover:border-[#0B2E8A] hover:text-[#0B2E8A] transition-colors"
          >
            View All Products
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {collections.length === 0 ? (
          <EmptyState
            title="No Collections Yet"
            description="Collections added from the Admin CMS will appear here."
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((col) => (
              <Link
                key={col.id}
                href={`/collections/${col.slug}`}
                className="group relative flex aspect-[4/3] overflow-hidden rounded-2xl border border-[#DCE4F0] bg-[#06132B] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0B2E8A]/12"
              >
                <img
                  src={col.image_url || "/images/redwan-bottle.jpg"}
                  alt={col.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-5 pb-5 pt-12 sm:px-6">
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold leading-tight text-white">
                    {col.name}
                  </h2>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white backdrop-blur-xs transition-transform duration-300 group-hover:translate-x-1 group-hover:border-[#D8B282] group-hover:text-[#D8B282]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </StorefrontLayout>
  );
}
