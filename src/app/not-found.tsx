import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function NotFound() {
  return <><SiteHeader /><main className="not-found-page"><div className="container"><span className="eyebrow">ERROR / 404</span><h1>Lost in the <span>wrong route.</span></h1><p>The page you are looking for does not exist or may have moved.</p><Link className="button button-primary" href="/"><ArrowLeft size={16} /> Back home</Link></div></main><SiteFooter /></>;
}
