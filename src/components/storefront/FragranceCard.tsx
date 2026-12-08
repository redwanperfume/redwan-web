"use client";

import React, { useState } from "react";
import { Clock, Droplets, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buildWhatsAppUrl, formatINR } from "@/lib/utils";
import type { Product, SiteSettings } from "@/types/database";

interface FragranceCardProps {
  product: Product;
  settings: SiteSettings;
}

export function FragranceCard({ product, settings }: FragranceCardProps) {
  const [open, setOpen] = useState(false);

  const enquiryMessage = `Hello ${settings.brand_name}, I would like to enquire about *${product.name}* (${product.concentration}, ${product.volume_ml}ml)${
    product.sku ? ` [SKU: ${product.sku}]` : ""
  }. Please share availability and pricing details.`;

  const whatsappUrl = buildWhatsAppUrl(settings.whatsapp_number, enquiryMessage);

  return (
    <>
      <article className="group flex flex-col overflow-hidden rounded-xl sm:rounded-2xl border border-[#DCE4F0] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#0B2E8A]/35 hover:shadow-xl hover:shadow-[#0B2E8A]/8">
        <div
          onClick={() => setOpen(true)}
          className="relative aspect-square sm:aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#06132B]"
        >
          <img
            src={product.image_url || "/images/redwan-bottle.jpg"}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06132B]/70 via-transparent to-transparent" />

          <div className="absolute left-2 top-2 sm:left-3.5 sm:top-3.5 flex flex-wrap gap-1">
            {product.collection_name && (
              <span className="rounded-full bg-[#06132B]/80 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[9px] sm:text-[11px] font-medium text-[#EBD2AF] backdrop-blur-xs border border-white/10 truncate max-w-[120px] sm:max-w-none">
                {product.collection_name}
              </span>
            )}
          </div>

          <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3.5 sm:right-3.5 flex items-center justify-between gap-1 text-[10px] sm:text-xs font-medium text-white/95">
            <span className="truncate">{product.concentration}</span>
            <span className="shrink-0 rounded-full bg-white/15 px-1.5 sm:px-2 py-0.5 backdrop-blur-xs">
              {product.volume_ml} ml
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-3 sm:p-5">
          <div className="flex items-start justify-between gap-2">
            <h3
              onClick={() => setOpen(true)}
              className="cursor-pointer font-serif text-base sm:text-xl font-semibold leading-snug text-[#0B1324] group-hover:text-[#0B2E8A] transition-colors line-clamp-1"
            >
              {product.name}
            </h3>
            {settings.show_prices && product.price_inr != null && (
              <span className="shrink-0 font-sans text-xs sm:text-sm font-bold text-[#0B2E8A]">
                {formatINR(product.price_inr)}
              </span>
            )}
          </div>

          <p className="mt-1 sm:mt-1.5 line-clamp-2 text-xs sm:text-sm leading-relaxed text-[#52607A]">
            {product.short_description}
          </p>

          {product.top_notes.length > 0 && (
            <div className="mt-2.5 sm:mt-3.5 hidden sm:flex flex-wrap gap-1.5">
              {product.top_notes.slice(0, 3).map((note) => (
                <span
                  key={note}
                  className="rounded-full bg-[#EEF3FA] px-2.5 py-0.5 text-[11px] font-medium text-[#26324A]"
                >
                  {note}
                </span>
              ))}
            </div>
          )}

          <div className="mt-auto pt-3 sm:pt-5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 sm:h-10 w-full items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#0B2E8A] px-2.5 sm:px-4 text-[11px] sm:text-xs font-semibold text-white hover:bg-[#169C46] transition-colors"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>Order / Enquire</span>
            </a>
          </div>
        </div>
      </article>

      {/* Fragrance Detail Modal */}
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={product.name}
        description={`${product.concentration} · ${product.volume_ml} ml · ${product.fragrance_family}`}
        size="lg"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-[#DCE4F0] bg-[#06132B]">
              <img
                src={product.image_url || "/images/redwan-bottle.jpg"}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {product.collection_name && (
                  <Badge variant="cobalt">{product.collection_name}</Badge>
                )}
                <Badge variant="gold">{product.gender_profile}</Badge>
                {product.in_stock ? (
                  <Badge variant="success">Available</Badge>
                ) : (
                  <Badge variant="warning">Made to Order</Badge>
                )}
              </div>

              {settings.show_prices && product.price_inr != null && (
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-bold text-[#0B2E8A]">
                    {formatINR(product.price_inr)}
                  </span>
                  {product.compare_at_price_inr && (
                    <span className="text-sm text-[#7E8CA4] line-through">
                      {formatINR(product.compare_at_price_inr)}
                    </span>
                  )}
                </div>
              )}

              <p className="text-sm leading-relaxed text-[#3A475F]">
                {product.description || product.short_description}
              </p>

              <div className="space-y-2.5 rounded-xl border border-[#DCE4F0] bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0B2E8A]">
                  <Sparkles className="h-3.5 w-3.5 text-[#D8B282]" />
                  Olfactory Pyramid
                </div>
                <div className="grid grid-cols-1 gap-2.5 text-xs">
                  <div>
                    <span className="font-semibold text-[#0B1324]">Top Notes: </span>
                    <span className="text-[#52607A]">
                      {product.top_notes.join(", ") || "—"}
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#0B1324]">Heart Notes: </span>
                    <span className="text-[#52607A]">
                      {product.heart_notes.join(", ") || "—"}
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#0B1324]">Base Notes: </span>
                    <span className="text-[#52607A]">
                      {product.base_notes.join(", ") || "—"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#52607A]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#0B2E8A]" />
                  Longevity: <strong className="text-[#0B1324]">{product.longevity}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Droplets className="h-3.5 w-3.5 text-[#0B2E8A]" />
                  {product.concentration}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#169C46] px-6 text-sm font-semibold text-white hover:bg-[#128139] transition-colors shadow-sm"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Order / Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
