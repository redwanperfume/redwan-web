import React from "react";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { CollectionsManager } from "@/components/admin/CollectionsManager";
import { getCurrentAdmin } from "@/lib/auth/admin-session";
import { getCollections } from "@/lib/data/repository";
import { getDataSourceMode } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

export default async function AdminCollectionsPage() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");

  const collections = await getCollections({ includeInactive: true });

  return (
    <AdminShell admin={admin} dataSourceMode={getDataSourceMode()}>
      <CollectionsManager initialCollections={collections} />
    </AdminShell>
  );
}
