import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  FolderKanban,
  MessageSquareText,
  Settings,
  Sparkles,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { Badge } from "@/components/ui/Badge";
import { getCurrentAdmin } from "@/lib/auth/admin-session";
import {
  getCollections,
  getEnquiries,
  getProducts,
} from "@/lib/data/repository";
import { getDataSourceMode } from "@/lib/supabase/config";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const [collections, products, enquiries] = await Promise.all([
    getCollections({ includeInactive: true }),
    getProducts({ includeInactive: true }),
    getEnquiries(),
  ]);

  const newEnquiries = enquiries.filter((e) => e.status === "new").length;

  return (
    <AdminShell admin={admin} dataSourceMode={getDataSourceMode()}>
      <div className="space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0B2E8A]">
            OVERVIEW
          </p>
          <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1324]">
            Welcome back, {admin.full_name}
          </h2>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Collections",
              value: collections.length,
              href: "/admin/collections",
              icon: FolderKanban,
              sub: `${collections.filter((c) => c.is_active).length} active`,
            },
            {
              label: "Fragrances",
              value: products.length,
              href: "/admin/products",
              icon: Sparkles,
              sub: `${products.filter((p) => p.is_featured).length} featured`,
            },
            {
              label: "Total Enquiries",
              value: enquiries.length,
              href: "/admin/enquiries",
              icon: MessageSquareText,
              sub: `${newEnquiries} new leads`,
            },
            {
              label: "Contact & Brand",
              value: "Active",
              href: "/admin/settings",
              icon: Settings,
              sub: "WhatsApp & socials",
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <Link
                key={stat.label}
                href={stat.href}
                className="group rounded-2xl border border-[#DCE4F0] bg-white p-5 transition-all hover:border-[#0B2E8A] hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#52607A]">
                    {stat.label}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF3FA] text-[#0B2E8A]">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <p className="mt-3 font-serif text-4xl font-semibold text-[#0B1324]">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-[#64738C]">{stat.sub}</p>
              </Link>
            );
          })}
        </div>

        {/* Recent Enquiries */}
        <div className="rounded-2xl border border-[#DCE4F0] bg-white overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#DCE4F0] px-6 py-4">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#0B1324]">
                Recent Partner &amp; Product Enquiries
              </h3>
              <p className="text-xs text-[#52607A]">
                Latest incoming leads from your storefront and WhatsApp flows
              </p>
            </div>
            <Link
              href="/admin/enquiries"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2E8A] hover:text-[#082268]"
            >
              Manage All
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {enquiries.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#5E5B55]">
              No enquiries received yet.
            </div>
          ) : (
            <div className="divide-y divide-[#EFE9DE]">
              {enquiries.slice(0, 5).map((enq) => (
                <div
                  key={enq.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 hover:bg-[#FAF8F4]"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-sm text-[#171816]">
                        {enq.full_name}
                      </span>
                      <Badge variant="gold">{enq.enquiry_type}</Badge>
                      <Badge
                        variant={
                          enq.status === "new"
                            ? "info"
                            : enq.status === "qualified"
                            ? "success"
                            : "default"
                        }
                      >
                        {enq.status}
                      </Badge>
                    </div>
                    <p className="mt-1 truncate text-xs text-[#5E5B55]">
                      {enq.company_name ? `${enq.company_name} · ` : ""}
                      {enq.city ? `${enq.city}, ${enq.country}` : enq.email}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-[#736F68]">
                    {formatDate(enq.created_at)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
