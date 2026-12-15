"use client";

import React, { useState } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { EnquiryType, SiteSettings } from "@/types/database";

const ENQUIRY_TYPE_OPTIONS = [
  {
    value: "partner",
    label: "Brand Partnership",
    description: "Strategic retail & global brand collaborations",
  },
  {
    value: "distributor",
    label: "Distributor Opportunity",
    description: "Regional or national wholesale distribution",
  },
  {
    value: "franchise",
    label: "Franchise Opportunity",
    description: "Launch a flagship REDWAN Perfume kiosk or boutique",
  },
  {
    value: "vending",
    label: "Smart Vending Machine",
    description: "24/7 automated perfume vending placement (malls, airports, hotels)",
  },
  {
    value: "product",
    label: "Fragrance / Corporate Gifting",
    description: "Bulk orders, private curation & bespoke gifting",
  },
  {
    value: "general",
    label: "General Enquiry",
    description: "Questions about our fragrances or houses",
  },
];

interface EnquiryFormProps {
  settings: SiteSettings;
  defaultType?: EnquiryType | "vending";
  productName?: string;
  productId?: string;
}

export function EnquiryForm({
  settings,
  defaultType = "partner",
  productName,
  productId,
}: EnquiryFormProps) {
  const [enquiryType, setEnquiryType] = useState<string>(defaultType);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("India");
  const [message, setMessage] = useState(
    productName ? `I would like to enquire about ${productName}.` : ""
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  function validate() {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      next.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (phone.trim().length < 7) {
      next.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (message.trim().length < 10) {
      next.message = "Please share a few details about your enquiry (min 10 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please correct the highlighted fields before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enquiry_type: enquiryType === "vending" ? "partner" : enquiryType,
          full_name: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company_name: companyName.trim(),
          city: city.trim(),
          country: country.trim(),
          product_id: productId ?? null,
          product_name:
            enquiryType === "vending"
              ? "Smart Vending Machine"
              : productName ?? "",
          message: message.trim(),
          source: "website",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit your enquiry.");
      }

      toast.success(
        "Enquiry received! Our luxury partnership desk will contact you shortly."
      );
      setFullName("");
      setEmail("");
      setPhone("");
      setCompanyName("");
      setCity("");
      setMessage("");
      setErrors({});
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Something went wrong. Please try again.";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }

  function handleWhatsAppDirect() {
    const typeLabel =
      ENQUIRY_TYPE_OPTIONS.find((o) => o.value === enquiryType)?.label ||
      "Partner Enquiry";
    const text = [
      `Hello ${settings.brand_name},`,
      `Enquiry Type: ${typeLabel}`,
      fullName ? `Name: ${fullName}` : null,
      companyName ? `Company: ${companyName}` : null,
      city ? `Location: ${city}, ${country}` : null,
      productName ? `Fragrance: ${productName}` : null,
      message ? `Message: ${message}` : settings.whatsapp_default_message,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      buildWhatsAppUrl(settings.whatsapp_number, text),
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <Select
        label="Enquiry Category"
        value={enquiryType}
        onChange={setEnquiryType}
        options={ENQUIRY_TYPE_OPTIONS}
        required
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Full Name"
          placeholder="e.g. Aarav Mehta"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          error={errors.fullName}
          required
        />
        <Input
          label="Email Address"
          type="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          required
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Phone / WhatsApp"
          placeholder="+91 98765 43210"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          error={errors.phone}
          required
        />
        <Input
          label="Company / Boutique Name"
          placeholder="Optional"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="City"
          placeholder="e.g. Mumbai"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <Input
          label="Country"
          placeholder="e.g. India"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />
      </div>

      <Textarea
        label="Your Message"
        placeholder="Tell us about your territory, retail profile, or fragrance requirements..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        error={errors.message}
        required
      />

      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={submitting}
          className="w-full sm:flex-1"
        >
          <Send className="h-4 w-4" />
          Submit Enquiry
        </Button>
        <Button
          type="button"
          variant="whatsapp"
          size="lg"
          onClick={handleWhatsAppDirect}
          className="w-full sm:flex-1"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Enquire via WhatsApp
        </Button>
      </div>
    </form>
  );
}
