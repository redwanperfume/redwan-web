import React from "react";
import { cn } from "@/lib/utils";

interface CountryFlagProps {
  code: string;
  className?: string;
}

export function CountryFlag({ code, className }: CountryFlagProps) {
  const base = cn(
    "inline-block h-4 w-6 shrink-0 rounded-[3px] shadow-xs ring-1 ring-white/25 overflow-hidden",
    className
  );

  switch (code) {
    case "CH":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-label="Switzerland flag">
          <rect width="24" height="16" fill="#D52B1E" />
          <rect x="10.2" y="3.2" width="3.6" height="9.6" fill="#FFFFFF" />
          <rect x="7.2" y="6.2" width="9.6" height="3.6" fill="#FFFFFF" />
        </svg>
      );
    case "CA":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-label="Canada flag">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect width="6" height="16" fill="#D80621" />
          <rect x="18" width="6" height="16" fill="#D80621" />
          <path
            d="M12 3.2L13 5.7L14.8 5.1L14.2 7.5L16 8.3L14.9 9.5L15.3 10.7L12.6 10.3V12.8H11.4V10.3L8.7 10.7L9.1 9.5L8 8.3L9.8 7.5L9.2 5.1L11 5.7Z"
            fill="#D80621"
          />
        </svg>
      );
    case "FR":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-label="France flag">
          <rect width="8" height="16" fill="#002395" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#ED2939" />
        </svg>
      );
    case "AU":
      return (
        <svg viewBox="0 0 24 16" className={base} aria-label="Australia flag">
          <rect width="24" height="16" fill="#012169" />
          {/* Simplified Union Jack canton */}
          <rect width="11" height="8" fill="#012169" />
          <path d="M0 0L11 8M11 0L0 8" stroke="#FFFFFF" strokeWidth="1.6" />
          <path d="M0 0L11 8M11 0L0 8" stroke="#C8102E" strokeWidth="0.8" />
          <path d="M5.5 0V8M0 4H11" stroke="#FFFFFF" strokeWidth="2.4" />
          <path d="M5.5 0V8M0 4H11" stroke="#C8102E" strokeWidth="1.3" />
          {/* Southern Cross + Commonwealth stars */}
          <circle cx="5.5" cy="12" r="1.2" fill="#FFFFFF" />
          <circle cx="18" cy="4" r="0.8" fill="#FFFFFF" />
          <circle cx="20.5" cy="6.8" r="0.8" fill="#FFFFFF" />
          <circle cx="15.8" cy="7.5" r="0.8" fill="#FFFFFF" />
          <circle cx="18" cy="11.5" r="0.9" fill="#FFFFFF" />
          <circle cx="19.5" cy="9.2" r="0.55" fill="#FFFFFF" />
        </svg>
      );
    default:
      return null;
  }
}
