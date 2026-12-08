"use client";

import React from "react";
import { Toaster } from "sonner";

export function ToasterProvider() {
  return (
    <Toaster
      position="top-right"
      richColors
      closeButton
      expand={false}
      toastOptions={{
        style: {
          borderRadius: "14px",
          fontFamily: "var(--font-sans)",
        },
      }}
    />
  );
}
