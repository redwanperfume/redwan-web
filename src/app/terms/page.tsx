import React from "react";
import type { Metadata } from "next";
import { StorefrontLayout } from "@/components/storefront/StorefrontLayout";
import { getSiteSettings } from "@/lib/data/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default async function TermsPage() {
  const settings = await getSiteSettings();

  return (
    <StorefrontLayout settings={settings}>
      <section className="mx-auto max-w-3xl px-4 sm:px-6 py-16 space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8A6D3F]">
          LEGAL
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#171816]">
          Terms &amp; Conditions
        </h1>
        <div className="space-y-4 text-sm leading-relaxed text-[#4A463F]">
          <p>
            Welcome to {settings.brand_name}. By accessing this website, you
            agree to use the site and its enquiry channels lawfully and in good
            faith.
          </p>
          <p>
            All brand trademarks, bottle designs, fragrance descriptions, and
            visual content are the intellectual property of {settings.brand_name}{" "}
            and may not be reproduced without written authorization.
          </p>
          <p>
            Distributor, franchise, and wholesale arrangements are governed by
            separate formal commercial agreements executed directly with{" "}
            {settings.brand_name}.
          </p>
        </div>
      </section>
    </StorefrontLayout>
  );
}
