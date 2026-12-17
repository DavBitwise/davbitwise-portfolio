import Image from "next/image";
import { ArrowUpRight, Github, Globe2 } from "lucide-react";
import type { Project } from "@/lib/content";
import { siteConfig } from "@/lib/site";

function safeUrl(value: string | null) {
  if (!value) return null;
  try { const url = new URL(value); return ["http:", "https:"].includes(url.protocol) ? url.href : null; } catch { return null; }
}

export function ProjectCard({project}: { project: Project; index?: number }) {
  const isPortfolio = /^davbitwise(?:\.dev)?\s+portfolio$/i.test(project.title.trim());
  const live = safeUrl(project.liveUrl) || (isPortfolio ? siteConfig.url : null);
  const source = safeUrl(project.githubUrl) || (isPortfolio ? "https://github.com/DavBitwise/davbitwise-portfolio" : null);
  return (
    <article className="sig-project-card" data-reveal>
      <div className={`sig-project-visual ${isPortfolio ? "sig-portfolio-visual" : "sig-project-fallback"}`}>
        {isPortfolio ? (
          <div className="sig-browser-frame">
            <div className="sig-browser-bar" aria-hidden="true"><span /><span /><span /><span className="sig-browser-address">davbitwise.dev</span></div>
            <Image src="/media/portfolio-preview.webp" alt="Screenshot of the redesigned Davbitwise portfolio home page" width={1280} height={800} unoptimized sizes="(max-width: 900px) 100vw, 650px" className="sig-project-image" />
          </div>
        ) : (
          <div className="sig-project-cover"><span>{project.title}</span><div>{project.stack.slice(0, 3).join(" / ")}</div></div>
        )}
      </div>
      <div className="sig-project-info">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="sig-tech-list">{project.stack.map((item, i) => <li key={`${item}-${i}`}>{item}</li>)}</ul>
        {(live || source) && <div className="sig-project-actions">
          {live && <a className="glass-control glass-primary" href={live} target="_blank" rel="noopener noreferrer"><Globe2 size={17} /> Live site <ArrowUpRight size={16} /></a>}
          {source && <a className="glass-control glass-secondary" href={source} target="_blank" rel="noopener noreferrer"><Github size={17} /> Source code <ArrowUpRight size={16} /></a>}
        </div>}
      </div>
    </article>
  );
}
