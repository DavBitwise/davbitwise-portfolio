import { ArrowUpRight, Github, Globe2, LockKeyhole } from "lucide-react";
import type { Project } from "@/lib/content";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const status = project.liveUrl ? "Shipped" : project.featured ? "Featured project" : "Personal project";

  return (
    <article className="project-card">
      <div className="project-meta-column">
        <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
        <span className={`project-status ${project.liveUrl ? "is-shipped" : ""}`}>
          <span />{status}
        </span>
      </div>
      <div className="project-main-column">
        <div className="project-title-line">
          <h3>{project.title}</h3>
          <ArrowUpRight size={19} aria-hidden="true" />
        </div>
        <p>{project.description}</p>
        <div className="project-bottom-line">
          <div className="tag-list">
            {project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
          </div>
          <div className="project-links">
            {project.githubUrl ? (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Github size={15} /> GitHub</a>
            ) : (
              <span className="project-private"><LockKeyhole size={14} /> Source link not provided</span>
            )}
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"><Globe2 size={15} /> Live site</a>}
          </div>
        </div>
      </div>
    </article>
  );
}
