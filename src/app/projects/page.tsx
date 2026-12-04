import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProjectCard } from "@/components/project-card";
import { getProjects } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Projects", description: "Selected projects and experiments from Davbitwise." };

export default async function ProjectsPage() {
  const projects = await getProjects();
  return <><SiteHeader /><main className="inner-page"><section className="inner-hero"><div className="container"><span className="eyebrow">THE WORK / 01</span><h1>Built with curiosity.<br /><span>Made to be useful.</span></h1><p>A small collection of real projects I am building and improving. I add public source-code and demo links whenever they are ready to share.</p></div></section><section className="section inner-projects"><div className="container"><div className="projects-grid">{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div></div></section></main><SiteFooter /></>;
}
