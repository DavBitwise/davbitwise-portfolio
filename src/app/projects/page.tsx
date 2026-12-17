import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ProjectCard } from "@/components/project-card";
import { getProjects } from "@/lib/content";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {title:"Work", description:"Selected work and personal projects by Dawit."};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return <><SiteHeader /><main id="main-content" className="sig-inner" >
    <section id="top" className="sig-container sig-inner-heading"><h1>Selected work<span>.</span></h1><p>Personal projects and practical experiments.</p></section>
    <section className="sig-work sig-light"><div className="sig-container sig-projects">
      {projects.length ? projects.map(project => <ProjectCard key={project.id} project={project}/>) : <p className="sig-empty">New work will appear here as I add it.</p>}
    </div></section><ScrollReveal/></main><SiteFooter /></>;
}
