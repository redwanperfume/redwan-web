"use client";

import React, { useState } from "react";
import { Image as ImageIcon, Save } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { ImageUploader } from "@/components/ui/ImageUploader";
import { Input, Textarea } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Switch } from "@/components/ui/Switch";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { SiteSettings } from "@/types/database";

const PRESET_BANNER_LINKS = [
  {
    value: "/products",
    label: "Products Page (/products)",
    description: "Navigate shoppers directly to all fragrances",
  },
  {
    value: "/collections",
    label: "Collections Page (/collections)",
    description: "Navigate shoppers to the curated collections",
  },
  {
    value: "/business",
    label: "Business & Franchise (/business)",
    description: "Navigate partners to Distributor & Franchise page",
  },
  {
    value: "/enquiry",
    label: "Partner Enquiry Page (/enquiry)",
    description: "Navigate directly to the enquiry form",
  },
  {
    value: "/about",
    label: "About Page (/about)",
    description: "Navigate to brand story & heritage",
  },
  {
    value: "whatsapp",
    label: "WhatsApp Direct Chat",
    description: "Opens WhatsApp with your default enquiry message",
  },
  {
    value: "custom",
    label: "Custom URL / Collection Link",
    description: "Enter any internal route (e.g. /collections/oud-collection) or https:// URL",
  },
  {
    value: "none",
    label: "No Link (Display Only)",
    description: "Banner is purely visual and non-clickable",
  },
];

const PRESET_VALUES = new Set([
  "/products",
  "/collections",
  "/business",
  "/enquiry",
  "/about",
  "whatsapp",
  "none",
]);

interface SettingsManagerProps {
  initialSettings: SiteSettings;
}

export function SettingsManager({ initialSettings }: SettingsManagerProps) {
  const [form, setForm] = useState<SiteSettings>(initialSettings);
  const initialLink = (initialSettings.hero_banner_link ?? "/collections").trim();
  const [linkMode, setLinkMode] = useState<string>(
    PRESET_VALUES.has(initialLink) ? initialLink : "custom"
  );
  const [customLink, setCustomLink] = useState<string>(
    PRESET_VALUES.has(initialLink) ? "" : initialLink
  );
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function updateField<K extends keyof SiteSettings>(
    key: K,
    value: SiteSettings[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleLinkModeChange(val: string) {
    setLinkMode(val);
    if (val !== "custom") {
      updateField("hero_banner_link", val);
    } else {
      updateField("hero_banner_link", customLink.trim());
    }
  }

  function validate() {
    const next: Record<string, string> = {};
    if (!form.phone.trim()) next.phone = "Contact phone number is required.";
    if (!form.whatsapp_number.trim()) {
      next.whatsapp_number = "WhatsApp number (with country code) is required.";
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid contact email.";
    }
    if (linkMode === "custom" && !customLink.trim()) {
      next.customLink =
        "Please enter a destination path (e.g. /collections/oud-collection) or full URL.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fix the highlighted fields before saving.");
      return;
    }

    const finalLink =
      linkMode === "custom" ? customLink.trim() : linkMode;

    setSaving(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          hero_banner_link: finalLink,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update site settings.");
      }

      setForm(data.settings);
      toast.success(
        "Hero banner, contact details & site settings updated across the website."
      );
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to save settings."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-8" noValidate>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0B2E8A]">
            GLOBAL SITE CONFIGURATION
          </p>
          <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1324]">
            Banner, Contact &amp; Settings
          </h2>
        </div>
        <Button type="submit" variant="primary" size="lg" loading={saving}>
          <Save className="h-4 w-4" />
          Save Settings
        </Button>
      </div>

      {/* Hero Full-Width Banner (Cloudinary) */}
      <div className="rounded-2xl border border-[#DCE4F0] bg-white p-6 space-y-5">
        <div className="flex items-center gap-2.5 border-b border-[#EEF3FA] pb-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF3FA] text-[#0B2E8A]">
            <ImageIcon className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#0B1324]">
              Homepage Full Banner (Cloudinary)
            </h3>
            <p className="text-xs text-[#52607A]">
              Displayed edge-to-edge on the homepage with no overlay text or
              buttons. Choose where visitors navigate when they click the banner.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ImageUploader
            label="Desktop Full Banner Image (Recommended 1920 × 760)"
            value={form.hero_banner_url || ""}
            onChange={(url, pid) => {
              updateField("hero_banner_url", url);
              updateField("hero_banner_public_id", pid ?? null);
            }}
            folder="redwan-perfume/banners"
          />

          <ImageUploader
            label="Mobile Banner Image (Optional — falls back to Desktop)"
            value={form.hero_banner_mobile_url || ""}
            onChange={(url, pid) => {
              updateField("hero_banner_mobile_url", url);
              updateField("hero_banner_mobile_public_id", pid ?? null);
            }}
            folder="redwan-perfume/banners"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select
            label="Banner Click Navigation"
            value={linkMode}
            onChange={handleLinkModeChange}
            options={PRESET_BANNER_LINKS}
          />
          <Input
            label="Banner Alt Text (SEO)"
            value={form.hero_banner_alt || ""}
            onChange={(e) => updateField("hero_banner_alt", e.target.value)}
            placeholder="REDWAN Perfume Signature Collection Banner"
          />
        </div>

        {linkMode === "custom" && (
          <Input
            label="Custom Click Destination URL or Route"
            value={customLink}
            onChange={(e) => {
              setCustomLink(e.target.value);
              updateField("hero_banner_link", e.target.value);
            }}
            placeholder="/collections/oud-collection or https://..."
            error={errors.customLink}
            required
          />
        )}
      </div>

      {/* Contact & WhatsApp Details */}
      <div className="rounded-2xl border border-[#DCE4F0] bg-white p-6 space-y-5">
        <div className="flex items-center gap-2.5 border-b border-[#EEF3FA] pb-3">
          <WhatsAppIcon className="h-5 w-5 text-[#169C46]" />
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#0B1324]">
              Contact &amp; WhatsApp Enquiry Details
            </h3>
            <p className="text-xs text-[#52607A]">
              Updates navbar, footer, floating WhatsApp button, enquiry page, and
              per-fragrance WhatsApp links instantly.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Display Phone Number"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="+91 98765 43210"
            error={errors.phone}
            required
          />
          <Input
            label="WhatsApp Number (with country code, digits only)"
            value={form.whatsapp_number}
            onChange={(e) => updateField("whatsapp_number", e.target.value)}
            placeholder="919876543210"
            hint="Used for all wa.me WhatsApp enquiry buttons"
            error={errors.whatsapp_number}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Official Email"
            type="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="info@redwanperfume.in"
            error={errors.email}
            required
          />
          <Input
            label="Country / Region Label (Footer)"
            value={form.city_country}
            onChange={(e) => updateField("city_country", e.target.value)}
            placeholder="India"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Full Headquarters Address"
            value={form.address}
            onChange={(e) => updateField("address", e.target.value)}
          />
          <Input
            label="Business Hours"
            value={form.business_hours}
            onChange={(e) => updateField("business_hours", e.target.value)}
          />
        </div>

        <Textarea
          label="Default WhatsApp Enquiry Message"
          value={form.whatsapp_default_message}
          onChange={(e) =>
            updateField("whatsapp_default_message", e.target.value)
          }
        />
      </div>

      {/* Social Links */}
      <div className="rounded-2xl border border-[#DCE4F0] bg-white p-6 space-y-5">
        <div className="border-b border-[#EEF3FA] pb-3">
          <h3 className="font-serif text-2xl font-semibold text-[#0B1324]">
            Social Media Links
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Input
            label="Instagram URL"
            value={form.instagram_url}
            onChange={(e) => updateField("instagram_url", e.target.value)}
            placeholder="https://instagram.com/..."
          />
          <Input
            label="YouTube URL"
            value={form.youtube_url}
            onChange={(e) => updateField("youtube_url", e.target.value)}
            placeholder="https://youtube.com/..."
          />
          <Input
            label="LinkedIn URL"
            value={form.linkedin_url}
            onChange={(e) => updateField("linkedin_url", e.target.value)}
            placeholder="https://linkedin.com/..."
          />
        </div>
      </div>

      {/* E-Commerce Readiness */}
      <div className="rounded-2xl border border-[#DCE4F0] bg-white p-6 space-y-5">
        <div className="border-b border-[#EEF3FA] pb-3">
          <h3 className="font-serif text-2xl font-semibold text-[#0B1324]">
            E-Commerce Transition Controls
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 rounded-xl border border-[#DCE4F0] bg-[#F8FAFD] p-4">
          <Switch
            checked={form.show_prices}
            onChange={(val) => updateField("show_prices", val)}
            label="Display Fragrance Prices on Storefront"
            description="Keep OFF for brand-presence & enquiry mode; turn ON when ready for e-commerce pricing."
          />
          <Switch
            checked={form.ecommerce_mode}
            onChange={(val) => updateField("ecommerce_mode", val)}
            label="E-Commerce Mode Flag"
            description="Marks catalogue ready for checkout integration."
          />
        </div>
      </div>
    </form>
  );
}
