"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "gold" | "outline" | "ghost" | "danger" | "whatsapp";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  fullWidth?: boolean;
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-[#0B2E8A] text-white hover:bg-[#082268] shadow-sm shadow-[#0B2E8A]/20 border border-[#0B2E8A]",
  secondary:
    "bg-[#EEF3FA] text-[#0B1324] hover:bg-[#E1EBF8] border border-[#D4E0F0]",
  gold:
    "bg-[#D8B282] text-[#06132B] hover:bg-[#CAA06C] font-semibold shadow-sm border border-[#CAA06C]",
  outline:
    "bg-white text-[#0B1324] border border-[#CBD6E6] hover:border-[#0B2E8A] hover:text-[#0B2E8A]",
  ghost:
    "bg-transparent text-[#26324A] hover:bg-[#EEF3FA] border border-transparent",
  danger:
    "bg-red-600 text-white hover:bg-red-700 shadow-sm border border-red-600",
  whatsapp:
    "bg-[#169C46] text-white hover:bg-[#128139] shadow-sm border border-[#169C46]",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "h-9 px-3.5 text-xs rounded-lg gap-1.5",
  md: "h-11 px-5 text-sm rounded-xl gap-2",
  lg: "h-12 px-6 text-sm rounded-full gap-2.5",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2E8A] focus-visible:ring-offset-2",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin shrink-0" />}
      {children}
    </button>
  );
}
