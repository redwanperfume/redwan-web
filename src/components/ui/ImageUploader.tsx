"use client";

import React, { useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/Input";

interface ImageUploaderProps {
  label?: string;
  value: string;
  onChange: (url: string, publicId?: string | null) => void;
  folder?: string;
  error?: string;
}

export function ImageUploader({
  label = "Image",
  value,
  onChange,
  folder,
  error,
}: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file (JPG, PNG, or WebP).");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be 5 MB or less.");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      if (folder) formData.append("folder", folder);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Image upload failed.");
      }

      onChange(data.url, data.publicId ?? null);
      toast.success("Image uploaded to Cloudinary.");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to upload image.";
      toast.error(message);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-2.5">
      <label className="block text-xs font-semibold uppercase tracking-wider text-[#26324A]">
        {label}
      </label>

      <div className="rounded-2xl border border-dashed border-[#CBD6E6] bg-white p-4">
        {value ? (
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl border border-[#DCE4F0] bg-[#EEF3FA]">
              <img
                src={value}
                alt="Preview"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0 space-y-2 w-full">
              <p className="truncate text-xs text-[#5E5B55]">{value}</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4DFEE] bg-[#F8FAFD] px-3 py-1.5 text-xs font-medium text-[#0B1324] hover:bg-[#EEF3FA] cursor-pointer"
                >
                  {uploading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <UploadCloud className="h-3.5 w-3.5" />
                  )}
                  Replace via Cloudinary
                </button>
                <button
                  type="button"
                  onClick={() => onChange("", null)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="flex w-full flex-col items-center justify-center py-6 text-center cursor-pointer"
          >
            {uploading ? (
              <Loader2 className="h-7 w-7 animate-spin text-[#0C231E]" />
            ) : (
              <ImagePlus className="h-7 w-7 text-[#8C8476]" />
            )}
            <span className="mt-2 text-sm font-medium text-[#171816]">
              {uploading ? "Uploading to Cloudinary..." : "Click to upload image"}
            </span>
            <span className="mt-0.5 text-xs text-[#736F68]">
              PNG, JPG, WebP up to 5MB — stored in Cloudinary
            </span>
          </button>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      <Input
        placeholder="Or paste an image URL (e.g. https://res.cloudinary.com/...)"
        value={value}
        onChange={(e) => onChange(e.target.value, null)}
        error={error}
      />
    </div>
  );
}
