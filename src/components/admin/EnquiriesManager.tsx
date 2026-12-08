"use client";

import React, { useMemo, useState } from "react";
import { Mail, MessageSquareText, Phone, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { EmptyState } from "@/components/ui/EmptyState";
import { Select } from "@/components/ui/Select";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buildWhatsAppUrl, formatDate } from "@/lib/utils";
import type { Enquiry, EnquiryStatus } from "@/types/database";

const TYPE_FILTER_OPTIONS = [
  { value: "all", label: "All Enquiry Types" },
  { value: "partner", label: "Brand Partnership" },
  { value: "distributor", label: "Distributor" },
  { value: "franchise", label: "Franchise" },
  { value: "product", label: "Product / Gifting" },
  { value: "general", label: "General" },
];

const STATUS_OPTIONS = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "closed", label: "Closed" },
];

const STATUS_FILTER_OPTIONS = [
  { value: "all", label: "All Statuses" },
  ...STATUS_OPTIONS,
];

interface EnquiriesManagerProps {
  initialEnquiries: Enquiry[];
}

export function EnquiriesManager({ initialEnquiries }: EnquiriesManagerProps) {
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialEnquiries);
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deleteTarget, setDeleteTarget] = useState<Enquiry | null>(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = useMemo(() => {
    return enquiries.filter((e) => {
      if (typeFilter !== "all" && e.enquiry_type !== typeFilter) return false;
      if (statusFilter !== "all" && e.status !== statusFilter) return false;
      return true;
    });
  }, [enquiries, typeFilter, statusFilter]);

  async function handleStatusChange(id: string, status: EnquiryStatus) {
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update status.");
      }
      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status } : e))
      );
      toast.success(`Enquiry marked as "${status}".`);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to update enquiry status."
      );
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/enquiries/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to delete enquiry.");
      }
      setEnquiries((prev) => prev.filter((e) => e.id !== deleteTarget.id));
      toast.success(`Deleted enquiry from ${deleteTarget.full_name}.`);
      setDeleteTarget(null);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to delete enquiry."
      );
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0B2E8A]">
          PARTNER &amp; CLIENT LEADS
        </p>
        <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1324]">
          Enquiries Inbox
        </h2>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 rounded-2xl border border-[#DCE4F0] bg-white p-4">
        <Select
          label="Filter by Type"
          value={typeFilter}
          onChange={setTypeFilter}
          options={TYPE_FILTER_OPTIONS}
        />
        <Select
          label="Filter by Status"
          value={statusFilter}
          onChange={setStatusFilter}
          options={STATUS_FILTER_OPTIONS}
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<MessageSquareText className="h-5 w-5" />}
          title="No Matching Enquiries"
          description="Incoming distributor, franchise, and fragrance enquiries will appear here."
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((enq) => {
            const replyUrl = buildWhatsAppUrl(
              enq.phone,
              `Hello ${enq.full_name}, thank you for contacting REDWAN Perfume regarding your ${enq.enquiry_type} enquiry. How may our partnership team assist you?`
            );

            return (
              <div
                key={enq.id}
                className="rounded-2xl border border-[#DCE4F0] bg-white p-5 sm:p-6 shadow-xs space-y-4"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-serif text-2xl font-semibold text-[#171816]">
                        {enq.full_name}
                      </h3>
                      <Badge variant="gold">{enq.enquiry_type}</Badge>
                      {enq.product_name && (
                        <Badge variant="emerald">{enq.product_name}</Badge>
                      )}
                      <span className="text-xs text-[#736F68]">
                        · {formatDate(enq.created_at)}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#5E5B55]">
                      <a
                        href={`mailto:${enq.email}`}
                        className="inline-flex items-center gap-1 hover:text-[#0C231E]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        {enq.email}
                      </a>
                      <a
                        href={`tel:${enq.phone}`}
                        className="inline-flex items-center gap-1 hover:text-[#0C231E]"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        {enq.phone}
                      </a>
                      {enq.company_name && <span>Company: {enq.company_name}</span>}
                      {(enq.city || enq.country) && (
                        <span>
                          Location: {[enq.city, enq.country].filter(Boolean).join(", ")}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="w-40">
                      <Select
                        value={enq.status}
                        onChange={(val) =>
                          handleStatusChange(enq.id, val as EnquiryStatus)
                        }
                        options={STATUS_OPTIONS}
                      />
                    </div>
                    <a
                      href={replyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#1E8E4A] px-4 text-xs font-semibold text-white hover:bg-[#17743B] transition-colors"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Reply
                    </a>
                    <Button
                      type="button"
                      variant="ghost"
                      size="md"
                      onClick={() => setDeleteTarget(enq)}
                      className="text-red-600 hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <p className="rounded-xl bg-[#F8FAFD] border border-[#DCE4F0] p-4 text-sm leading-relaxed text-[#26324A]">
                  {enq.message}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* Reusable Delete Confirmation Modal */}
      <ConfirmModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Enquiry?"
        itemName={deleteTarget ? `${deleteTarget.full_name} (${deleteTarget.enquiry_type})` : undefined}
        description="This enquiry record will be permanently removed from your CRM inbox."
        loading={deleting}
      />
    </div>
  );
}
