import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProjectCard } from "@/components/project-card";
import { getProjects } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Projects", description: "Selected projects and experiments from Davbitwise." };

export default async function ProjectsPage() {
  const projects = await getProjects();
  return <><SiteHeader /><main className="inner-page"><section className="inner-hero"><div className="container"><span className="eyebrow">THE WORK / 01</span><h1>Built with curiosity.<br /><span>Made to be useful.</span></h1><p>A collection of projects, experiments and ideas brought to life through code. More work will be added as the journey continues.</p></div></section><section className="section inner-projects"><div className="container"><div className="projects-grid">{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div></div></section></main><SiteFooter /></>;
}
