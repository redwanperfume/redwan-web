"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { FragranceCard } from "@/components/storefront/FragranceCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Select } from "@/components/ui/Select";
import type { Collection, Product, SiteSettings } from "@/types/database";

interface ProductsCatalogProps {
  collections: Collection[];
  products: Product[];
  settings: SiteSettings;
}

export function ProductsCatalog({
  collections,
  products,
  settings,
}: ProductsCatalogProps) {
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
    <div className="space-y-8 sm:space-y-10">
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
          title="No Products Found"
          description="Try adjusting your search query or filter selections to explore our full perfume catalog."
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
