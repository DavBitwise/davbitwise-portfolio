import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminPanel } from "@/components/admin-panel";
import { isAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin Dashboard", robots: { index: false, follow: false } };

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdmin())) redirect("/admin/login");
  return <main className="admin-page"><AdminPanel /></main>;
}
