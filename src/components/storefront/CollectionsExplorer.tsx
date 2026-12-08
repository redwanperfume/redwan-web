"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, SlidersHorizontal } from "lucide-react";
import { FragranceCard } from "@/components/storefront/FragranceCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Select } from "@/components/ui/Select";
import type { Collection, Product, SiteSettings } from "@/types/database";

interface CollectionsExplorerProps {
  collections: Collection[];
  products: Product[];
  settings: SiteSettings;
}

export function CollectionsExplorer({
  collections,
  products,
  settings,
}: CollectionsExplorerProps) {
  const [search, setSearch] = useState("");
  const [selectedCollection, setSelectedCollection] = useState("all");
  const [selectedConcentration, setSelectedConcentration] = useState("all");

  const collectionOptions = useMemo(
    () => [
      { value: "all", label: "All Collections" },
      ...collections.map((c) => ({
        value: c.id,
        label: c.name,
        description: c.tagline,
      })),
    ],
    [collections]
  );

  const concentrationOptions = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.concentration)));
    return [
      { value: "all", label: "All Concentrations" },
      ...unique.map((c) => ({ value: c, label: c })),
    ];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (selectedCollection !== "all" && p.collection_id !== selectedCollection) {
        return false;
      }
      if (
        selectedConcentration !== "all" &&
        p.concentration !== selectedConcentration
      ) {
        return false;
      }
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const haystack = [
          p.name,
          p.short_description,
          p.fragrance_family,
          ...p.top_notes,
          ...p.heart_notes,
          ...p.base_notes,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [products, selectedCollection, selectedConcentration, search]);

  return (
    <div className="space-y-12">
      {/* Collection Showcase Cards */}
      {collections.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {collections.map((col) => (
            <Link
              key={col.id}
              href={`/collections/${col.slug}`}
              className="group relative flex aspect-[16/10] overflow-hidden rounded-2xl border border-[#DCE4F0] bg-[#06132B] shadow-sm"
            >
              <img
                src={col.image_url || "/images/redwan-bottle.jpg"}
                alt={col.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-5 pb-4 pt-12 text-white">
                <h2 className="font-serif text-xl sm:text-2xl font-semibold">
                  {col.name}
                </h2>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white backdrop-blur-xs transition-transform group-hover:translate-x-1 group-hover:border-[#D8B282] group-hover:text-[#D8B282]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Filter Bar */}
      <div className="rounded-2xl border border-[#DCE4F0] bg-white p-4 sm:p-5 shadow-xs">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 items-end">
          <div className="md:col-span-5 space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#26324A]">
              Search Fragrances or Notes
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7E8CA4]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search oud, rose, saffron, bergamot..."
                className="h-11 w-full rounded-xl border border-[#D4DFEE] bg-[#F8FAFD] pl-10 pr-4 text-sm text-[#0B1324] placeholder:text-[#8E9BB0] focus:border-[#0B2E8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2E8A]/20"
              />
            </div>
          </div>

          <div className="md:col-span-4">
            <Select
              label="Collection"
              value={selectedCollection}
              onChange={setSelectedCollection}
              options={collectionOptions}
            />
          </div>

          <div className="md:col-span-3">
            <Select
              label="Concentration"
              value={selectedConcentration}
              onChange={setSelectedConcentration}
              options={concentrationOptions}
            />
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filteredProducts.length === 0 ? (
        <EmptyState
          icon={<SlidersHorizontal className="h-5 w-5" />}
          title="No Fragrances Found"
          description="Try adjusting your search query or filter selections to explore our full perfume library."
        />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <FragranceCard
              key={product.id}
              product={product}
              settings={settings}
            />
          ))}
        </div>
      )}
    </div>
  );
}
