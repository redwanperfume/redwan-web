import React from "react";
import type { Metadata } from "next";
import { StorefrontLayout } from "@/components/storefront/StorefrontLayout";
import { getSiteSettings } from "@/lib/data/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();

  return (
    <StorefrontLayout settings={settings}>
      <section className="mx-auto max-w-3xl px-4 sm:px-6 py-16 space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8A6D3F]">
          LEGAL
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#171816]">
          Privacy Policy
        </h1>
        <div className="space-y-4 text-sm leading-relaxed text-[#4A463F]">
          <p>
            {settings.brand_name} respects your privacy and is committed to
            protecting the personal information you share when submitting
            partnership, distributor, franchise, or fragrance enquiries.
          </p>
          <p>
            Information collected through our enquiry forms (such as name,
            email, phone number, company name, and city) is used strictly to
            respond to your request and provide requested product or business
            information.
          </p>
          <p>
            We never sell or rent your contact information to third parties. For
            data removal or privacy questions, contact us at{" "}
            <a
              href={`mailto:${settings.email}`}
              className="font-medium text-[#0C231E] underline"
            >
              {settings.email}
            </a>
            .
          </p>
        </div>
      </section>
    </StorefrontLayout>
  );
}
