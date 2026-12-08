import React from "react";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { SettingsManager } from "@/components/admin/SettingsManager";
import { getCurrentAdmin } from "@/lib/auth/admin-session";
import { getSiteSettings } from "@/lib/data/repository";
import { getDataSourceMode } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");

  const settings = await getSiteSettings();

  return (
    <AdminShell admin={admin} dataSourceMode={getDataSourceMode()}>
      <SettingsManager initialSettings={settings} />
    </AdminShell>
  );
}
