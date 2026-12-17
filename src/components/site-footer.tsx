import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail, Rss } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { BrandWordmark } from "./brand-wordmark";
export function SiteFooter() {
  return <footer className="sig-footer"><div className="sig-container">
    <div className="sig-footer-top">
      <Link href="/" aria-label="Davbitwise home" className="sig-footer-brand"><BrandWordmark/></Link>
      <nav className="sig-footer-nav" aria-label="Footer navigation"><Link href="/#about">About</Link><Link href="/projects">Work</Link><Link href="/blog">Writing</Link><Link href="/#contact">Contact</Link></nav>
      <div className="sig-socials" aria-label="Social links"><a className="glass-control glass-icon" href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18}/></a><a className="glass-control glass-icon" href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a><a className="glass-control glass-icon" href={`mailto:${siteConfig.email}`} aria-label="Email"><Mail size={18}/></a><a className="glass-control glass-icon" href="/feed.xml" aria-label="RSS feed"><Rss size={18}/></a></div>
    </div>
    <div className="sig-footer-bottom"><span>© {new Date().getFullYear()} Dawit.</span><Link href="/#top">Back to top <ArrowUpRight size={15}/></Link></div>
  </div></footer>;
}
