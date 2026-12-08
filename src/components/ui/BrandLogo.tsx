import React from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  compact = false,
  className,
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <img
      src="/images/logo.png"
      alt="REDWAN Perfume"
      className={cn(
        "w-auto object-contain select-none",
        compact ? "h-9 sm:h-10" : "h-10 sm:h-11",
        isLight && "brightness-0 invert",
        className
      )}
    />
  );
}
