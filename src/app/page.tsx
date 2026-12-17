import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Braces, Code2, Database, Github, Linkedin, Mail } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProjectCard } from "@/components/project-card";
import { WritingCard } from "@/components/writing-card";
import { ContactForm } from "@/components/contact-form";
import { ScrollReveal } from "@/components/scroll-reveal";
import { getPosts, getProjects } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

const toolkit = [
  { icon: Code2, name: "Interfaces & web", tools: ["HTML", "CSS", "JavaScript", "React", "Next.js"], description: "Building responsive pages, reusable components and accessible interfaces." },
  { icon: Braces, name: "Programming", tools: ["Python", "TypeScript"], description: "Practising programming fundamentals, small scripts and typed application code." },
  { icon: Database, name: "Data & deployment", tools: ["PostgreSQL", "Neon", "Git", "GitHub", "Vercel"], description: "Connecting applications to a database and deploying working software to the web." },
];

export default async function HomePage() {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="signature-home">
        <section id="top" className="signature-hero sig-container" aria-labelledby="hero-heading">
          <div className="sig-hero-copy">
            <p className="sig-role">Computer Science student</p>
            <h1 id="hero-heading">Hi, I’m<br /><span>Dawit.</span></h1>
            <p className="sig-hero-lead">Building real things while learning how they work.</p>
            <p className="sig-hero-description">I’m exploring software development and interface design through personal projects. This is where I share what I build and what I learn.</p>
            <div className="sig-hero-actions">
              <Link href="#projects" className="glass-control glass-primary">Explore my work <ArrowDown size={19} aria-hidden="true" /></Link>
              <div className="sig-socials" aria-label="Social links">
                <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="glass-control glass-icon" aria-label="GitHub"><Github size={20} /></a>
                <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="glass-control glass-icon" aria-label="LinkedIn"><Linkedin size={20} /></a>
                <a href={`mailto:${siteConfig.email}`} className="glass-control glass-icon" aria-label="Email"><Mail size={20} /></a>
              </div>
            </div>
          </div>
          <figure className="sig-hero-art">
            <Image src="/media/hero-d.webp" fill sizes="(max-width: 900px) 100vw, 570px" priority unoptimized alt="" className="sig-hero-image" />
          </figure>
        </section>

        <section id="projects" className="sig-work sig-light" aria-labelledby="work-heading">
          <div className="sig-container">
            <div className="sig-section-head" data-reveal>
              <div><h2 id="work-heading">Selected work<span>.</span></h2><p>Personal projects and practical experiments with software.</p></div>
              <Link href="/projects" className="glass-control glass-secondary">All projects <ArrowUpRight size={18} /></Link>
            </div>
            <div className="sig-projects">
              {projects.length ? projects.slice(0, 4).map((project) => <ProjectCard key={project.id} project={project} />) : <p className="sig-empty">New projects will appear here as I add them.</p>}
            </div>
          </div>
        </section>

        <section id="about" className="sig-about sig-container" aria-labelledby="about-heading">
          <div className="sig-about-title" data-reveal>
            <p className="sig-section-label">About me</p>
            <h2 id="about-heading">Computer Science,<br /> <span>put into practice.</span></h2>
          </div>
          <div className="sig-about-copy" data-reveal>
            <p className="sig-about-intro">I’m Dawit, a Computer Science student interested in how software works and how thoughtful interfaces make technology easier to use.</p>
            <p>I learn through coursework and personal projects, from programming fundamentals to building and deploying full-stack web applications. This portfolio is one example: it connects a responsive frontend to a database, a content dashboard, and a contact form.</p>
            <p>I’m continuing to develop my skills in web development, software design, and working with data.</p>
            <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="sig-inline-link"><Github size={18} /> Find me on GitHub <ArrowUpRight size={16} /></a>
          </div>
        </section>

        <section id="toolkit" className="sig-toolkit" aria-labelledby="toolkit-heading">
          <div className="sig-container">
            <div className="sig-section-head" data-reveal><div><h2 id="toolkit-heading">My toolkit<span>.</span></h2><p>Technologies I use and continue to learn.</p></div></div>
            <div className="sig-toolkit-grid">
              {toolkit.map(({ icon: Icon, name, tools, description }) => (
                <article className="sig-tool-card" key={name} data-reveal>
                  <div className="sig-tool-icon"><Icon size={25} strokeWidth={1.7} aria-hidden="true" /></div>
                  <h3>{name}</h3><p>{description}</p>
                  <ul className="sig-tech-list" aria-label={name}><>{tools.map(tool => <li key={tool}>{tool}</li>)}</></ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="writing" className="sig-writing sig-container" aria-labelledby="writing-heading">
          <div className="sig-section-head" data-reveal>
            <div><h2 id="writing-heading">Notes &amp; writing<span>.</span></h2><p>Practical lessons from studying and building software.</p></div>
            <Link href="/blog" className="glass-control glass-secondary">All writing <ArrowUpRight size={18} /></Link>
          </div>
          <div className="sig-writing-grid">
            {posts.length ? posts.slice(0, 3).map(post => <WritingCard key={post.id} post={post} />) : <p className="sig-empty">New notes will appear here.</p>}
          </div>
        </section>

        <section id="contact" className="sig-contact sig-light" aria-labelledby="contact-heading">
          <div className="sig-container sig-contact-grid">
            <div className="sig-contact-copy" data-reveal>
              <h2 id="contact-heading">Let’s connect<span>.</span></h2>
              <p>Have a project, an opportunity, or a question? I’d be happy to hear from you.</p>
              <div className="sig-contact-links">
                <a href={`mailto:${siteConfig.email}`}><Mail size={21} /><span><strong>Email</strong><small>{siteConfig.email}</small></span><ArrowUpRight size={18} /></a>
                <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer"><Github size={21} /><span><strong>GitHub</strong><small>@davbitwise</small></span><ArrowUpRight size={18} /></a>
                <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={21} /><span><strong>LinkedIn</strong><small>Connect with me</small></span><ArrowUpRight size={18} /></a>
              </div>
            </div>
            <div className="sig-contact-form" data-reveal><h3>Send a message</h3><ContactForm /></div>
          </div>
        </section>
        <ScrollReveal />
      </main>
      <SiteFooter />
    </>
  );
}
