"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export function Input({
  label,
  error,
  hint,
  className,
  id,
  required,
  ...props
}: InputProps) {
  const inputId = id || props.name;
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold uppercase tracking-wider text-[#26324A]"
        >
          {label}
          {required && <span className="ml-1 text-red-600">*</span>}
        </label>
      )}
      <input
        id={inputId}
        required={required}
        className={cn(
          "w-full h-11 rounded-xl border bg-white px-3.5 text-sm text-[#0B1324] placeholder:text-[#8E9BB0] transition-all focus:outline-none focus:ring-2 focus:ring-[#0B2E8A]/20 focus:border-[#0B2E8A]",
          error ? "border-red-500 focus:border-red-500 focus:ring-red-200" : "border-[#D4DFEE]",
          className
        )}
        {...props}
      />
      {error ? (
        <p className="text-xs font-medium text-red-600">{error}</p>
      ) : hint ? (
        <p className="text-xs text-[#64738C]">{hint}</p>
      ) : null}
    </div>
  );
}

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export function Textarea({
  label,
  error,
  hint,
  className,
  id,
  required,
  ...props
}: TextareaProps) {
  const inputId = id || props.name;
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold uppercase tracking-wider text-[#26324A]"
        >
          {label}
          {required && <span className="ml-1 text-red-600">*</span>}
        </label>
      )}
      <textarea
        id={inputId}
        required={required}
        className={cn(
          "w-full min-h-[104px] rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0B1324] placeholder:text-[#8E9BB0] transition-all focus:outline-none focus:ring-2 focus:ring-[#0B2E8A]/20 focus:border-[#0B2E8A]",
          error ? "border-red-500 focus:border-red-500 focus:ring-red-200" : "border-[#D4DFEE]",
          className
        )}
        {...props}
      />
      {error ? (
        <p className="text-xs font-medium text-red-600">{error}</p>
      ) : hint ? (
        <p className="text-xs text-[#64738C]">{hint}</p>
      ) : null}
    </div>
  );
}
