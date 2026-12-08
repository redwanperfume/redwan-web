"use client";

import React from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { SiteSettings } from "@/types/database";

interface FloatingWhatsAppProps {
  settings: SiteSettings;
}

export function FloatingWhatsApp({ settings }: FloatingWhatsAppProps) {
  const href = buildWhatsAppUrl(
    settings.whatsapp_number,
    settings.whatsapp_default_message
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#169C46] px-3.5 sm:px-4 text-white shadow-lg shadow-[#06132B]/25 transition-all duration-200 hover:scale-[1.04] hover:bg-[#128139]"
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="hidden sm:inline text-xs font-semibold tracking-wide">
        Chat
      </span>
    </a>
  );
}
