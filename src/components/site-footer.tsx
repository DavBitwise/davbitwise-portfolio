import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Rss } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-identity">
          <Link href="/" className="footer-wordmark">DAVBITWISE</Link>
          <p>{siteConfig.stack}</p>
        </div>
        <nav className="footer-links" aria-label="Social links">
          <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} /></a>
          <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
          <a href="/feed.xml">RSS <Rss size={14} /></a>
        </nav>
        <div className="footer-credit">
          <span>© {new Date().getFullYear()} DAVBITWISE</span>
          <span>Built and deployed by Dawit D.</span>
        </div>
      </div>
    </footer>
  );
}
