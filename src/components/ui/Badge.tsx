import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "emerald" | "cobalt" | "gold" | "success" | "warning" | "danger" | "info";
  className?: string;
}

const badgeStyles: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "bg-[#EEF3FA] text-[#26324A] border-[#D4DFEE]",
  emerald: "bg-[#0B2E8A] text-white border-[#0B2E8A]",
  cobalt: "bg-[#0B2E8A] text-white border-[#0B2E8A]",
  gold: "bg-[#FBF3E6] text-[#8E6636] border-[#E7CFA9]",
  success: "bg-emerald-50 text-emerald-800 border-emerald-200",
  warning: "bg-amber-50 text-amber-800 border-amber-200",
  danger: "bg-red-50 text-red-700 border-red-200",
  info: "bg-blue-50 text-blue-800 border-blue-200",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        badgeStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
