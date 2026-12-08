import React from "react";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { EnquiriesManager } from "@/components/admin/EnquiriesManager";
import { getCurrentAdmin } from "@/lib/auth/admin-session";
import { getEnquiries } from "@/lib/data/repository";
import { getDataSourceMode } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");

  const enquiries = await getEnquiries();

  return (
    <AdminShell admin={admin} dataSourceMode={getDataSourceMode()}>
      <EnquiriesManager initialEnquiries={enquiries} />
    </AdminShell>
  );
}
