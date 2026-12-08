import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { StorefrontLayout } from "@/components/storefront/StorefrontLayout";
import { FragranceCard } from "@/components/storefront/FragranceCard";
import { EmptyState } from "@/components/ui/EmptyState";
import {
  getCollectionBySlug,
  getProducts,
  getSiteSettings,
} from "@/lib/data/repository";

export const dynamic = "force-dynamic";

export default async function SingleCollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, collection] = await Promise.all([
    getSiteSettings(),
    getCollectionBySlug(slug),
  ]);

  if (!collection) {
    notFound();
  }

  const products = await getProducts({ collectionId: collection.id });

  return (
    <StorefrontLayout settings={settings}>
      <section className="relative overflow-hidden bg-[#06132B] text-white">
        <img
          src={collection.image_url || "/images/redwan-bottle.jpg"}
          alt={collection.name}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06132B] via-[#06132B]/85 to-[#0B2E8A]/45" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#D8B282] hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Collections
          </Link>
          <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-semibold">
            {collection.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#C8D4E8]">
            {collection.description || collection.tagline}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {products.length === 0 ? (
          <EmptyState
            title="Fragrances Coming Soon"
            description="No fragrances have been published in this collection yet. Check back soon or enquire with our perfumery desk."
          />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {products.map((product) => (
              <FragranceCard
                key={product.id}
                product={product}
                settings={settings}
              />
            ))}
          </div>
        )}
      </section>
    </StorefrontLayout>
  );
}
