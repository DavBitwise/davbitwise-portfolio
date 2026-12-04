import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Send } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div>
          <Link href="/" className="brand footer-brand"><span className="brand-mark">d<span>.</span></span><span>DAVBITWISE</span></Link>
          <p>Curiosity into code. Ideas into useful things.</p>
        </div>
        <div className="footer-socials">
          {siteConfig.socials.github && <a href={siteConfig.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>}
          {siteConfig.socials.linkedin && <a href={siteConfig.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>}
          {siteConfig.socials.telegram && <a href={siteConfig.socials.telegram} target="_blank" rel="noreferrer" aria-label="Telegram"><Send size={18} /></a>}
          <Link href="/admin/login" aria-label="Admin login" className="admin-shortcut"><ArrowUpRight size={15} /></Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Davbitwise. Built with curiosity.</span>
        <span>Designed & developed with care.</span>
      </div>
    </footer>
  );
}
