import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
export default function NotFound() {
  return <><SiteHeader/><main id="main-content" className="sig-inner"><div id="top" className="sig-container sig-inner-heading"><h1>Page not found<span>.</span></h1><p>This page may have moved or no longer exists.</p><Link className="glass-control glass-primary" href="/"><ArrowLeft size={18}/> Back home</Link></div></main><SiteFooter/></>;
}
