import type { Metadata } from "next";
import { ArrowUpRight, Database, Github, Layers3, Workflow } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ProjectCard } from "@/components/project-card";
import { getProjects } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {title:"Work", description:"Selected work and personal projects by Dawit."};

const caseStudy = [
  { icon: Layers3, name: "Interface", text: "A responsive Next.js and React frontend with glass-inspired controls, light and dark themes, and keyboard-accessible navigation." },
  { icon: Database, name: "Content & data", text: "PostgreSQL stores projects, articles and contact messages; a private workspace manages content without editing the frontend." },
  { icon: Workflow, name: "Deployment", text: "Git tracks source changes, GitHub hosts the repository, and Vercel serves the website on a custom domain." },
];

export default async function ProjectsPage() {
  const projects = await getProjects();
  const showPortfolioDetails = projects.some(project => /^davbitwise(?:\.dev)?\s+portfolio$/i.test(project.title.trim()));
  return <><SiteHeader /><main id="main-content" className="sig-inner">
    <section id="top" className="sig-container sig-inner-heading">
      <h1>Selected work<span>.</span></h1>
      <p>Web development, programming projects and the decisions behind them.</p>
      <a className="glass-control glass-secondary" href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer"><Github size={18} aria-hidden="true"/> Explore my GitHub <ArrowUpRight size={16} aria-hidden="true"/></a>
    </section>
    <section className="sig-work sig-light"><div className="sig-container sig-projects">
      {projects.length ? projects.map(project => <ProjectCard key={project.id} project={project}/>) : <p className="sig-empty">New work will appear here as I add it.</p>}
    </div></section>
    {showPortfolioDetails && <section className="sig-container sig-case-study" aria-labelledby="case-study-heading">
      <div className="sig-case-heading">
        <h2 id="case-study-heading">Behind the portfolio<span>.</span></h2>
        <p>A single site, three connected parts.</p>
      </div>
      <div className="sig-case-list">
      {caseStudy.map(({icon: Icon, name, text}) => <div className="sig-case-row" key={name}>
        <span className="sig-case-icon"><Icon size={23} strokeWidth={1.7} aria-hidden="true" /></span>
        <h3>{name}</h3><p>{text}</p>
      </div>)}
      </div>
      <a className="sig-inline-link" href="https://github.com/DavBitwise/davbitwise-portfolio" target="_blank" rel="noopener noreferrer"><Github size={18} aria-hidden="true"/> View the source <ArrowUpRight size={16} aria-hidden="true"/></a>
    </section>}
    <ScrollReveal/></main><SiteFooter /></>;
}
