import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { AdminLoginForm } from "@/components/admin-login-form";
import { isAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin Login", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect("/admin");
  return <main className="login-page"><div className="login-card"><Link href="/" className="brand"><span className="brand-mark">d<span>.</span></span><span>DAVBITWISE</span></Link><div className="login-icon"><LockKeyhole size={22} /></div><span className="eyebrow">PRIVATE AREA</span><h1>Welcome back.</h1><p>Sign in to manage your projects, writing and contact messages.</p><AdminLoginForm /><Link className="login-back" href="/"><ArrowLeft size={15} /> Return to website</Link></div><span className="login-footnote">DAVBITWISE / CONTENT MANAGEMENT</span></main>;
}
