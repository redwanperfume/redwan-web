"use client";

import React, { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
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
import { slugify } from "@/lib/utils";
import type { Collection, CollectionThemeAccent } from "@/types/database";

const THEME_OPTIONS = [
  { value: "emerald", label: "Deep Emerald", description: "Signature dark green luxury overlay" },
  { value: "gold", label: "Champagne Sand", description: "Warm gold & ivory light overlay" },
  { value: "burgundy", label: "Velvet Burgundy", description: "Rich crimson rose overlay" },
  { value: "obsidian", label: "Obsidian Noir", description: "Deep charcoal minimalist overlay" },
];

interface CollectionsManagerProps {
  initialCollections: Collection[];
}

export function CollectionsManager({
  initialCollections,
}: CollectionsManagerProps) {
  const [collections, setCollections] = useState<Collection[]>(initialCollections);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Collection | null>(null);
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<Collection | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Form state
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [tagline, setTagline] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [publicId, setPublicId] = useState<string | null>(null);
  const [themeAccent, setThemeAccent] = useState<CollectionThemeAccent>("emerald");
  const [sortOrder, setSortOrder] = useState("1");
  const [isFeatured, setIsFeatured] = useState(true);
  const [isActive, setIsActive] = useState(true);
  const [formError, setFormError] = useState("");

  function openCreate() {
    setEditing(null);
    setName("");
    setSlug("");
    setTagline("");
    setDescription("");
    setImageUrl("");
    setPublicId(null);
    setThemeAccent("emerald");
    setSortOrder(String(collections.length + 1));
    setIsFeatured(true);
    setIsActive(true);
    setFormError("");
    setModalOpen(true);
  }

  function openEdit(col: Collection) {
    setEditing(col);
    setName(col.name);
    setSlug(col.slug);
    setTagline(col.tagline);
    setDescription(col.description);
    setImageUrl(col.image_url);
    setPublicId(col.cloudinary_public_id ?? null);
    setThemeAccent(col.theme_accent);
    setSortOrder(String(col.sort_order));
    setIsFeatured(col.is_featured);
    setIsActive(col.is_active);
    setFormError("");
    setModalOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");

    if (name.trim().length < 2) {
      const msg = "Collection name must be at least 2 characters.";
      setFormError(msg);
      toast.error(msg);
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: name.trim(),
        slug: slugify(slug.trim() || name.trim()),
        tagline: tagline.trim(),
        description: description.trim(),
        image_url: imageUrl.trim(),
        cloudinary_public_id: publicId,
        theme_accent: themeAccent,
        sort_order: Number(sortOrder) || 0,
        is_featured: isFeatured,
        is_active: isActive,
      };

      const res = await fetch(
        editing ? `/api/collections/${editing.id}` : "/api/collections",
        {
          method: editing ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to save collection.");
      }

      if (editing) {
        setCollections((prev) =>
          prev.map((c) => (c.id === editing.id ? data.collection : c))
        );
        toast.success(`Updated "${data.collection.name}".`);
      } else {
        setCollections((prev) => [...prev, data.collection]);
        toast.success(`Created "${data.collection.name}".`);
      }

      setModalOpen(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unable to save collection.";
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
      const res = await fetch(`/api/collections/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to delete collection.");
      }
      setCollections((prev) => prev.filter((c) => c.id !== deleteTarget.id));
      toast.success(`Deleted "${deleteTarget.name}".`);
      setDeleteTarget(null);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to delete collection."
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
            CATALOGUE ARCHITECTURE
          </p>
          <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1324]">
            Collections
          </h2>
        </div>
        <Button onClick={openCreate} variant="primary">
          <Plus className="h-4 w-4" />
          Add Collection
        </Button>
      </div>

      {collections.length === 0 ? (
        <EmptyState
          title="No Collections Yet"
          description="Create your first luxury fragrance collection to display on the homepage and catalogue."
          action={
            <Button onClick={openCreate}>
              <Plus className="h-4 w-4" />
              Create Collection
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {collections.map((col) => (
            <div
              key={col.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#DCE4F0] bg-white shadow-xs"
            >
              <div className="relative aspect-[16/10] bg-[#06132B]">
                <img
                  src={col.image_url || "/images/redwan-bottle.jpg"}
                  alt={col.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-3 top-3 flex gap-1.5">
                  <Badge variant={col.is_active ? "success" : "warning"}>
                    {col.is_active ? "Active" : "Hidden"}
                  </Badge>
                  {col.is_featured && <Badge variant="gold">Featured</Badge>}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#171816]">
                      {col.name}
                    </h3>
                    <p className="text-xs text-[#736F68]">/{col.slug}</p>
                  </div>
                  <span className="rounded-lg bg-[#F3ECE0] px-2 py-0.5 text-xs font-medium text-[#5E5B55]">
                    #{col.sort_order}
                  </span>
                </div>

                <p className="mt-2 line-clamp-2 text-sm text-[#5E5B55]">
                  {col.tagline || col.description}
                </p>

                <div className="mt-auto flex items-center gap-2 pt-5">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => openEdit(col)}
                    className="flex-1"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setDeleteTarget(col)}
                    className="text-red-600 hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Collection Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "Edit Collection" : "New Collection"}
        description="Configure collection branding, Cloudinary artwork, and visibility."
        size="lg"
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Collection Name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (!editing) setSlug(slugify(e.target.value));
              }}
              placeholder="e.g. Signature Collection"
              required
            />
            <Input
              label="URL Slug"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="signature-collection"
              required
            />
          </div>

          <Input
            label="Short Tagline"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="Timeless fragrances for everyday elegance."
          />

          <Textarea
            label="Full Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Editorial description displayed on the collection page..."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Select
              label="Card Theme Accent"
              value={themeAccent}
              onChange={(val) => setThemeAccent(val as CollectionThemeAccent)}
              options={THEME_OPTIONS}
            />
            <Input
              label="Display Order"
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            />
          </div>

          <ImageUploader
            label="Collection Cover Image"
            value={imageUrl}
            onChange={(url, pid) => {
              setImageUrl(url);
              setPublicId(pid ?? null);
            }}
            folder="redwan-perfume/collections"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 rounded-xl border border-[#E4DDD0] bg-white p-4">
            <Switch
              checked={isFeatured}
              onChange={setIsFeatured}
              label="Featured on Homepage"
              description="Show in the Signature Collections grid"
            />
            <Switch
              checked={isActive}
              onChange={setIsActive}
              label="Active / Published"
              description="Visible to storefront visitors"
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
              {editing ? "Save Changes" : "Create Collection"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Reusable Delete Confirmation Modal */}
      <ConfirmModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Collection?"
        itemName={deleteTarget?.name}
        description="Deleting this collection will remove it from the storefront. Fragrances assigned to it will remain in your catalogue without a collection."
        loading={deleting}
      />
    </div>
  );
}
