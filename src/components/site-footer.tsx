import Link from "next/link";
import { ArrowUpRight, Rss } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return <footer className="site-footer editorial-footer"><div className="container">
    <div className="footer-top-grid"><div><p className="eyebrow">A personal space on the web</p><p className="footer-intro">Learning. Building. Sharing.</p></div><nav aria-label="Footer navigation"><h2>Explore</h2><Link href="/#about">About</Link><Link href="/projects">Work</Link><Link href="/blog">Writing</Link></nav><nav aria-label="Social links"><h2>Connect</h2><a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14}/></a><a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14}/></a><a href={`mailto:${siteConfig.email}`}>Email <ArrowUpRight size={14}/></a><a href="/feed.xml">RSS <Rss size={14}/></a></nav></div>
    <Link href="/" className="footer-giant-wordmark" aria-label="Davbitwise home">DAVBITWISE<span>.</span></Link>
    <div className="footer-bottomline"><span>© {new Date().getFullYear()} DAVBITWISE</span><span>Built by Dawit.</span><a href="/#top" className="footer-top-link">Back to top ↑</a></div>
  </div></footer>;
}
