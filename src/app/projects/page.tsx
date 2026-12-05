import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProjectCard } from "@/components/project-card";
import { getProjects } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected work and personal projects by Dawit Dereje.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return <><SiteHeader /><main className="inner-page"><section className="inner-hero"><div className="container"><span className="eyebrow">selected work</span><h1>Things I&apos;ve made<br />and learned from.</h1><p>A collection of personal projects and experiments. I&apos;ll keep adding to this page as I build and learn.</p></div></section><section className="section inner-projects"><div className="container"><div className="projects-list">{projects.length ? projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />) : <div className="empty-state"><p>New work will appear here as I add it.</p></div>}</div></div></section></main><SiteFooter /></>;
}
