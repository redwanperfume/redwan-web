import React from "react";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { ProductsManager } from "@/components/admin/ProductsManager";
import { getCurrentAdmin } from "@/lib/auth/admin-session";
import { getCollections, getProducts } from "@/lib/data/repository";
import { getDataSourceMode } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");

  const [products, collections] = await Promise.all([
    getProducts({ includeInactive: true }),
    getCollections({ includeInactive: true }),
  ]);

  return (
    <AdminShell admin={admin} dataSourceMode={getDataSourceMode()}>
      <ProductsManager initialProducts={products} collections={collections} />
    </AdminShell>
  );
}
