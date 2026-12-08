"use client";

import React from "react";
import { AlertTriangle } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";

interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  title?: string;
  description?: string;
  itemName?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
}

export function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title = "Confirm Deletion",
  description = "This action cannot be undone. Are you sure you want to permanently remove this record?",
  itemName,
  confirmLabel = "Delete Permanently",
  cancelLabel = "Cancel",
  loading = false,
}: ConfirmModalProps) {
  return (
    <Modal open={open} onClose={onClose} size="sm">
      <div className="flex flex-col items-center text-center py-2">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600 ring-8 ring-red-50/60">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <h3 className="font-serif text-2xl font-semibold text-[#0B1324]">
          {title}
        </h3>
        {itemName && (
          <p className="mt-2 rounded-lg bg-[#EEF3FA] px-3 py-1 text-sm font-medium text-[#0B2E8A]">
            {itemName}
          </p>
        )}
        <p className="mt-3 text-sm leading-relaxed text-[#52607A]">
          {description}
        </p>

        <div className="mt-6 flex w-full items-center justify-end gap-3 border-t border-[#DCE4F0] pt-5">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={loading}
            className="flex-1"
          >
            {cancelLabel}
          </Button>
          <Button
            type="button"
            variant="danger"
            onClick={onConfirm}
            loading={loading}
            className="flex-1"
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
