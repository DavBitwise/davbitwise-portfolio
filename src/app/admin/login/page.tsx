import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { AdminLoginForm } from "@/components/admin-login-form";
import { BrandWordmark } from "@/components/brand-wordmark";
import { isAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Workspace sign in", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="ws-login">
      <div className="ws-login-visual" aria-hidden="true">
        <BrandWordmark />
        <div className="ws-login-art"><img src="/media/hero-d.webp" alt="" width={580} height={580} /></div>
        <p>Manage your portfolio.</p>
      </div>
      <div className="ws-login-content">
        <Link className="ws-back" href="/"><ArrowLeft size={17} /> Back to website</Link>
        <div className="ws-login-box">
          <div className="ws-login-brand"><BrandWordmark /></div>
          <div className="ws-login-icon"><LockKeyhole size={23} strokeWidth={1.8} /></div>
          <h1>Sign in to your workspace</h1>
          <p>Enter your administrator password to manage projects, articles and messages.</p>
          <AdminLoginForm />
        </div>
      </div>
    </main>
  );
}
