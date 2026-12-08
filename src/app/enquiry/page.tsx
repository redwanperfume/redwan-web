import React from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { StorefrontLayout } from "@/components/storefront/StorefrontLayout";
import { EnquiryForm } from "@/components/storefront/EnquiryForm";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { getSiteSettings } from "@/lib/data/repository";
import { buildWhatsAppUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Partner & Fragrance Enquiry",
  description:
    "Connect with REDWAN Perfume for retail orders, distributor, franchise, or bespoke fragrance enquiries.",
};

export default async function EnquiryPage() {
  const settings = await getSiteSettings();
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    settings.whatsapp_default_message
  );

  return (
    <StorefrontLayout settings={settings}>
      <section className="border-b border-[#DCE4F0] bg-gradient-to-b from-white to-[#F2F6FC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#0B2E8A]">
            CONCIERGE &amp; PARTNERSHIP DESK
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-6xl font-semibold text-[#0B1324]">
            Partner &amp; Fragrance Enquiry
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#52607A]">
            Whether you are ordering for yourself, planning corporate gifting, or
            exploring a REDWAN kiosk franchise or distributorship, we are here to
            help.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#06132B] p-7 sm:p-8 text-white space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D8B282]">
                  DIRECT CONTACT
                </p>
                <h2 className="mt-1.5 font-serif text-3xl font-semibold">
                  Reach {settings.brand_name}
                </h2>
              </div>

              <ul className="space-y-4 text-sm text-[#C8D4E8]">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B282]" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#8599BA]">
                      Phone
                    </p>
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                      className="font-medium text-white hover:text-[#D8B282]"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B282]" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#8599BA]">
                      Email
                    </p>
                    <a
                      href={`mailto:${settings.email}`}
                      className="font-medium text-white hover:text-[#D8B282]"
                    >
                      {settings.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B282]" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#8599BA]">
                      Headquarters
                    </p>
                    <p className="text-white">{settings.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B282]" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#8599BA]">
                      Business Hours
                    </p>
                    <p className="text-white">{settings.business_hours}</p>
                  </div>
                </li>
              </ul>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#169C46] px-6 text-sm font-semibold text-white hover:bg-[#128139] transition-colors"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Instant WhatsApp Enquiry
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-[#DCE4F0] bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="font-serif text-3xl font-semibold text-[#0B1324] mb-6">
              Send Us Your Requirements
            </h2>
            <EnquiryForm settings={settings} defaultType="partner" />
          </div>
        </div>
      </section>
    </StorefrontLayout>
  );
}
