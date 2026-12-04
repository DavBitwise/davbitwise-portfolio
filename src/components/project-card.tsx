import { ArrowUpRight, Github, Globe2 } from "lucide-react";
import type { Project } from "@/lib/content";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const hasPublicLinks = Boolean(project.githubUrl || project.liveUrl);

  return (
    <article className={`project-card ${project.featured ? "project-featured" : ""}`}>
      <div className="project-card-top">
        <span className="project-number">0{index + 1} / PROJECT</span>
        <div className="project-links">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`}>
              <Github size={15} /><span>Source</span>
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`}>
              <Globe2 size={15} /><span>Live demo</span>
            </a>
          )}
          {!hasPublicLinks && <span className="project-link-note">Public links not added</span>}
        </div>
      </div>
      <div className="project-art" aria-hidden="true">
        <div className="project-art-grid" />
        <span className="project-art-symbol">{project.title.toLowerCase().includes("davet") ? "{ bot }" : "{ build }"}</span>
        <span className="project-art-index">DV / {String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="project-card-body">
        <div className="project-title-line">
          <h3>{project.title}</h3>
          <ArrowUpRight size={19} />
        </div>
        <p>{project.description}</p>
        <div className="tag-list">
          {project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
        </div>
      </div>
    </article>
  );
}
