import Link from "next/link";
import { Github, Linkedin, Send } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div>
          <Link href="/" className="brand footer-brand"><span className="brand-mark">d<span>.</span></span><span>DAVBITWISE</span></Link>
          <p>Python bots, web projects and notes from the build process.</p>
        </div>
        <div className="footer-socials">
          {siteConfig.socials.github && <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a>}
          {siteConfig.socials.linkedin && <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>}
          {siteConfig.socials.telegram && <a href={siteConfig.socials.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram"><Send size={18} /></a>}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Davbitwise. Built with curiosity.</span>
        <span>Designed & developed with care.</span>
      </div>
    </footer>
  );
}
