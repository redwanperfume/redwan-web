import React from "react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#CBD6E6] bg-white px-6 py-14 text-center",
        className
      )}
    >
      {icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#EEF3FA] text-[#0B2E8A]">
          {icon}
        </div>
      )}
      <h3 className="font-serif text-2xl font-semibold text-[#0B1324]">
        {title}
      </h3>
      <p className="mt-1.5 max-w-md text-sm text-[#52607A]">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
