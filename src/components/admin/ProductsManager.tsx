"use client";

import React, { useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { EmptyState } from "@/components/ui/EmptyState";
import { ImageUploader } from "@/components/ui/ImageUploader";
import { Input, Textarea } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import { Switch } from "@/components/ui/Switch";
import { formatINR, slugify } from "@/lib/utils";
import type {
  Collection,
  FragranceConcentration,
  GenderProfile,
  Product,
} from "@/types/database";

const CONCENTRATION_OPTIONS = [
  { value: "Extrait de Parfum", label: "Extrait de Parfum" },
  { value: "Eau de Parfum", label: "Eau de Parfum" },
  { value: "Pure Attar", label: "Pure Attar" },
  { value: "Oud Oil", label: "Oud Oil" },
  { value: "Eau de Toilette", label: "Eau de Toilette" },
];

const GENDER_OPTIONS = [
  { value: "Unisex", label: "Unisex" },
  { value: "Masculine", label: "Masculine" },
  { value: "Feminine", label: "Feminine" },
];

interface ProductsManagerProps {
  initialProducts: Product[];
  collections: Collection[];
}

export function ProductsManager({
  initialProducts,
  collections,
}: ProductsManagerProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [collectionFilter, setCollectionFilter] = useState("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Form fields
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [sku, setSku] = useState("");
  const [collectionId, setCollectionId] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [description, setDescription] = useState("");
  const [fragranceFamily, setFragranceFamily] = useState("Woody Oriental");
  const [concentration, setConcentration] =
    useState<FragranceConcentration>("Eau de Parfum");
  const [genderProfile, setGenderProfile] = useState<GenderProfile>("Unisex");
  const [volumeMl, setVolumeMl] = useState("50");
  const [priceInr, setPriceInr] = useState("");
  const [longevity, setLongevity] = useState("10–12 Hours");
  const [topNotes, setTopNotes] = useState("");
  const [heartNotes, setHeartNotes] = useState("");
  const [baseNotes, setBaseNotes] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [publicId, setPublicId] = useState<string | null>(null);
  const [isFeatured, setIsFeatured] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [inStock, setInStock] = useState(true);
  const [formError, setFormError] = useState("");

  const collectionOptions = useMemo(
    () => [
      { value: "", label: "No Collection" },
      ...collections.map((c) => ({ value: c.id, label: c.name })),
    ],
    [collections]
  );

  const filterCollectionOptions = useMemo(
    () => [
      { value: "all", label: "All Collections" },
      ...collections.map((c) => ({ value: c.id, label: c.name })),
    ],
    [collections]
  );

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (collectionFilter !== "all" && p.collection_id !== collectionFilter) {
        return false;
      }
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        if (
          !p.name.toLowerCase().includes(q) &&
          !(p.sku || "").toLowerCase().includes(q) &&
          !p.fragrance_family.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [products, search, collectionFilter]);

  function openCreate() {
    setEditing(null);
    setName("");
    setSlug("");
    setSku("");
    setCollectionId(collections[0]?.id || "");
    setShortDescription("");
    setDescription("");
    setFragranceFamily("Woody Oriental");
    setConcentration("Eau de Parfum");
    setGenderProfile("Unisex");
    setVolumeMl("50");
    setPriceInr("");
    setLongevity("10–12 Hours");
    setTopNotes("");
    setHeartNotes("");
    setBaseNotes("");
    setImageUrl("");
    setPublicId(null);
    setIsFeatured(false);
    setIsActive(true);
    setInStock(true);
    setFormError("");
    setModalOpen(true);
  }

  function openEdit(p: Product) {
    setEditing(p);
    setName(p.name);
    setSlug(p.slug);
    setSku(p.sku || "");
    setCollectionId(p.collection_id || "");
    setShortDescription(p.short_description);
    setDescription(p.description);
    setFragranceFamily(p.fragrance_family);
    setConcentration(p.concentration);
    setGenderProfile(p.gender_profile);
    setVolumeMl(String(p.volume_ml));
    setPriceInr(p.price_inr != null ? String(p.price_inr) : "");
    setLongevity(p.longevity);
    setTopNotes(p.top_notes.join(", "));
    setHeartNotes(p.heart_notes.join(", "));
    setBaseNotes(p.base_notes.join(", "));
    setImageUrl(p.image_url);
    setPublicId(p.cloudinary_public_id ?? null);
    setIsFeatured(p.is_featured);
    setIsActive(p.is_active);
    setInStock(p.in_stock);
    setFormError("");
    setModalOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");

    if (name.trim().length < 2) {
      const msg = "Fragrance name must be at least 2 characters.";
      setFormError(msg);
      toast.error(msg);
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: name.trim(),
        slug: slugify(slug.trim() || name.trim()),
        sku: sku.trim() || null,
        collection_id: collectionId || null,
        short_description: shortDescription.trim(),
        description: description.trim(),
        fragrance_family: fragranceFamily.trim(),
        concentration,
        gender_profile: genderProfile,
        volume_ml: Number(volumeMl) || 50,
        price_inr: priceInr.trim() ? Number(priceInr) : null,
        longevity: longevity.trim(),
        top_notes: topNotes,
        heart_notes: heartNotes,
        base_notes: baseNotes,
        image_url: imageUrl.trim(),
        cloudinary_public_id: publicId,
        is_featured: isFeatured,
        is_active: isActive,
        in_stock: inStock,
      };

      const res = await fetch(
        editing ? `/api/products/${editing.id}` : "/api/products",
        {
          method: editing ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to save fragrance.");
      }

      const colName = collections.find(
        (c) => c.id === data.product.collection_id
      )?.name;
      const hydrated: Product = { ...data.product, collection_name: colName };

      if (editing) {
        setProducts((prev) =>
          prev.map((p) => (p.id === editing.id ? hydrated : p))
        );
        toast.success(`Updated "${hydrated.name}".`);
      } else {
        setProducts((prev) => [hydrated, ...prev]);
        toast.success(`Created "${hydrated.name}".`);
      }
      setModalOpen(false);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Unable to save fragrance.";
      setFormError(msg);
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/products/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to delete fragrance.");
      }
      setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      toast.success(`Deleted "${deleteTarget.name}".`);
      setDeleteTarget(null);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to delete fragrance."
      );
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0B2E8A]">
            E-COMMERCE READY CATALOGUE
          </p>
          <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1324]">
            Fragrances
          </h2>
        </div>
        <Button onClick={openCreate} variant="primary">
          <Plus className="h-4 w-4" />
          Add Fragrance
        </Button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 rounded-2xl border border-[#DCE4F0] bg-white p-4">
        <div className="sm:col-span-7 relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7E8CA4]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by fragrance name, SKU, or olfactory family..."
            className="h-11 w-full rounded-xl border border-[#D4DFEE] bg-[#F8FAFD] pl-10 pr-4 text-sm text-[#0B1324] focus:border-[#0B2E8A] focus:bg-white focus:outline-none"
          />
        </div>
        <div className="sm:col-span-5">
          <Select
            value={collectionFilter}
            onChange={setCollectionFilter}
            options={filterCollectionOptions}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No Fragrances Found"
          description="Add a new fragrance to your REDWAN catalogue or adjust your filters."
          action={
            <Button onClick={openCreate}>
              <Plus className="h-4 w-4" />
              Add Fragrance
            </Button>
          }
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#DCE4F0] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#DCE4F0] bg-[#F8FAFD] text-xs font-semibold uppercase tracking-wider text-[#52607A]">
                <tr>
                  <th className="px-5 py-3.5">Fragrance</th>
                  <th className="px-5 py-3.5">Collection</th>
                  <th className="px-5 py-3.5">Specs</th>
                  <th className="px-5 py-3.5">Price (INR)</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE9DE]">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-[#FAF8F4]/70">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={p.image_url || "/images/hero-bottle.jpg"}
                          alt={p.name}
                          className="h-12 w-12 rounded-xl border border-[#E4DDD0] object-cover shrink-0"
                        />
                        <div>
                          <p className="font-semibold text-[#171816]">{p.name}</p>
                          <p className="text-xs text-[#736F68]">
                            {p.sku || p.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs text-[#4A463F]">
                      {p.collection_name || "Unassigned"}
                    </td>
                    <td className="px-5 py-4 text-xs text-[#4A463F]">
                      <div>{p.concentration}</div>
                      <div className="text-[#736F68]">
                        {p.volume_ml} ml · {p.gender_profile}
                      </div>
                    </td>
                    <td className="px-5 py-4 font-medium text-[#171816]">
                      {p.price_inr != null ? formatINR(p.price_inr) : "On Enquiry"}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        <Badge variant={p.is_active ? "success" : "warning"}>
                          {p.is_active ? "Active" : "Draft"}
                        </Badge>
                        {p.is_featured && <Badge variant="gold">Featured</Badge>}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => openEdit(p)}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setDeleteTarget(p)}
                          className="text-red-600 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create / Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "Edit Fragrance" : "Add New Fragrance"}
        description="Configure olfactory notes, pricing, concentration, and Cloudinary bottle image."
        size="xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Input
              label="Fragrance Name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (!editing) setSlug(slugify(e.target.value));
              }}
              placeholder="e.g. Royal Cobalt"
              required
            />
            <Input
              label="URL Slug"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="royal-cobalt"
              required
            />
            <Input
              label="SKU (E-Commerce Ready)"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              placeholder="RDW-SIG-001"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Select
              label="Collection"
              value={collectionId}
              onChange={setCollectionId}
              options={collectionOptions}
            />
            <Select
              label="Concentration"
              value={concentration}
              onChange={(val) => setConcentration(val as FragranceConcentration)}
              options={CONCENTRATION_OPTIONS}
            />
            <Select
              label="Profile"
              value={genderProfile}
              onChange={(val) => setGenderProfile(val as GenderProfile)}
              options={GENDER_OPTIONS}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <Input
              label="Volume (ml)"
              type="number"
              value={volumeMl}
              onChange={(e) => setVolumeMl(e.target.value)}
              required
            />
            <Input
              label="Price (INR, Optional)"
              type="number"
              value={priceInr}
              onChange={(e) => setPriceInr(e.target.value)}
              placeholder="e.g. 5400"
            />
            <Input
              label="Olfactory Family"
              value={fragranceFamily}
              onChange={(e) => setFragranceFamily(e.target.value)}
              placeholder="Woody Oriental"
            />
            <Input
              label="Longevity"
              value={longevity}
              onChange={(e) => setLongevity(e.target.value)}
              placeholder="10–12 Hours"
            />
          </div>

          <Input
            label="Short Summary"
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            placeholder="One-line evocative description for cards"
          />

          <Textarea
            label="Full Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Detailed perfume story..."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Input
              label="Top Notes (comma separated)"
              value={topNotes}
              onChange={(e) => setTopNotes(e.target.value)}
              placeholder="Bergamot, Saffron, Neroli"
            />
            <Input
              label="Heart Notes (comma separated)"
              value={heartNotes}
              onChange={(e) => setHeartNotes(e.target.value)}
              placeholder="Cambodian Oud, Damask Rose"
            />
            <Input
              label="Base Notes (comma separated)"
              value={baseNotes}
              onChange={(e) => setBaseNotes(e.target.value)}
              placeholder="Amber, Sandalwood, Musk"
            />
          </div>

          <ImageUploader
            label="Product Bottle Image"
            value={imageUrl}
            onChange={(url, pid) => {
              setImageUrl(url);
              setPublicId(pid ?? null);
            }}
            folder="redwan-perfume/products"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 rounded-xl border border-[#E4DDD0] bg-white p-4">
            <Switch
              checked={isFeatured}
              onChange={setIsFeatured}
              label="Featured"
              description="Display on homepage"
            />
            <Switch
              checked={isActive}
              onChange={setIsActive}
              label="Published"
              description="Visible on storefront"
            />
            <Switch
              checked={inStock}
              onChange={setInStock}
              label="In Stock"
              description="Available for order"
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-[#E4DDD0] pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={saving}>
              {editing ? "Save Changes" : "Create Fragrance"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Reusable Delete Confirmation Modal */}
      <ConfirmModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Fragrance?"
        itemName={deleteTarget?.name}
        description="This fragrance will be permanently deleted from your catalogue."
        loading={deleting}
      />
    </div>
  );
}
