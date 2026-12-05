import Link from "next/link";
import { ArrowRight, ArrowUpRight, Braces, Compass, Lightbulb, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProjectCard } from "@/components/project-card";
import { ContactForm } from "@/components/contact-form";

import { formatPostDate, getPosts, getProjects, getReadTime } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

const toolkit = [
  ["Python", "Learning"],
  ["JavaScript", "Learning"],
  ["TypeScript", "Building"],
  ["Next.js", "Building"],
  ["React", "Learning"],
  ["PostgreSQL", "Learning"],
  ["HTML & CSS", "Building"],
  ["Git & GitHub", "Using"],
];

const focus = [
  { title: "Computer Science foundations", description: "Strengthening my understanding of programming, core concepts, and the way software systems fit together.", icon: Braces },
  { title: "Web development", description: "Practising responsive interfaces and learning how full-stack applications work from front to back.", icon: Compass },
  { title: "Data and deployment", description: "Exploring databases, hosting, and the details that help an application work beyond my computer.", icon: Sparkles },
];

export default async function HomePage() {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  const featured = projects.slice(0, 3);
  const latestPosts = posts.slice(0, 3);

  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero-section editorial-hero" id="top">
          <div className="container">
            <div className="hero-topline"><span><i aria-hidden="true" /> Personal portfolio / Computer Science</span><span>Independent &amp; curious</span></div>
            <h1 className="editorial-title">DAWIT<span>.</span><br/>STILL <span className="outline-title">LEARNING.</span></h1>
            <div className="hero-bottomline"><p className="hero-description">I&apos;m interested in software, design, and the ideas that make technology useful. This is where I share what I build and what I learn.</p><Link className="button button-primary hero-cta" href="#projects">Explore my work <ArrowUpRight size={19}/></Link></div>
            <div className="hero-index"><a href="#about"><span>01 / Profile</span><strong>About me</strong><ArrowUpRight size={20}/></a><a href="#projects"><span>02 / Collection</span><strong>My work <small>{String(projects.length).padStart(2,"0")}</small></strong><ArrowUpRight size={20}/></a><a href="#writing"><span>03 / Journal</span><strong>Writing <small>{String(posts.length).padStart(2,"0")}</small></strong><ArrowUpRight size={20}/></a></div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container section-grid">
            <div className="section-label"><span className="eyebrow">about</span></div>
            <div className="section-main">
              <p className="section-overline">A little about me</p>
              <h2 className="section-heading">Learning how technology works, then using it to make things.</h2>
              <p className="about-copy">I&apos;m Dawit, a Computer Science student interested in how technology works and how thoughtful software can make everyday things easier. I enjoy exploring programming, web development, and the ideas behind useful digital experiences. Right now, I&apos;m strengthening my foundations through coursework, personal projects, and hands-on practice.</p>
              <div className="current-badge"><span /> Currently exploring web development and software fundamentals</div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="toolkit">
          <div className="container">
            <div className="section-heading-row">
              <div><span className="eyebrow">toolkit</span><h2 className="section-heading">Things I&apos;m learning and using.</h2></div>
              <p className="section-side-note">An honest snapshot of the technologies I&apos;m exploring through study and practice.</p>
            </div>
            <div className="toolkit-list">
              {toolkit.map(([name, level]) => (
                <div className="toolkit-item" key={name}><span className="toolkit-name">{name}</span><span className="toolkit-leader" aria-hidden="true" /><span className="toolkit-level">{level}</span></div>
              ))}
            </div>
          </div>
        </section>

        <section className="section perspective-section">
          <div className="container">
            <div className="section-heading-row"><div><span className="eyebrow">what matters to me</span><h2 className="section-heading">Curiosity first. Progress every day.</h2></div></div>
            <div className="perspective-grid">
              <article className="perspective-item"><Lightbulb size={21} /><h3>Curiosity</h3><p>I like asking how things work and exploring the ideas behind the technology I use.</p></article>
              <article className="perspective-item"><Braces size={21} /><h3>Problem-solving</h3><p>I enjoy breaking a complex problem into smaller pieces and working through them carefully.</p></article>
              <article className="perspective-item"><Compass size={21} /><h3>Growth</h3><p>I learn through coursework, experiments, mistakes, and the steady practice of building.</p></article>
            </div>
          </div>
        </section>

        <section className="section approach-section" id="focus">
          <div className="container approach-inner">
            <div><span className="eyebrow">current focus</span><h2 className="section-heading">Where I&apos;m putting my energy.</h2></div>
            <div className="approach-list">
              {focus.map((item, index) => {
                const Icon = item.icon;
                return <div className="approach-item" key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{item.title}</h3><p>{item.description}</p></div><Icon size={20} /></div>;
              })}
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="container">
            <div className="section-heading-row"><div><span className="eyebrow">selected work</span><h2 className="section-heading">A few things I&apos;ve made.</h2></div><Link className="text-link desktop-link" href="/projects">View all work <ArrowUpRight size={16} /></Link></div>
            {featured.length ? <div className="projects-list">{featured.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div> : <div className="empty-state"><p>New work will appear here as I add it.</p></div>}
            <Link className="text-link mobile-link" href="/projects">View all work <ArrowUpRight size={16} /></Link>
          </div>
        </section>

        <section className="section writing-section" id="writing">
          <div className="container writing-inner"><div><span className="eyebrow">writing</span><h2 className="section-heading">Notes, ideas, and things I learn.</h2><p className="writing-intro">A place for practical lessons, thoughts, and reflections from my journey in Computer Science and software.</p><Link className="text-link writing-all-link" href="/blog">All writing <ArrowUpRight size={16} /></Link></div>
            {latestPosts.length ? <div className="writing-collection">{latestPosts.map(post => <Link key={post.id} className="latest-post-card" href={`/blog/${post.slug}`}><div className="post-card-meta"><span>{formatPostDate(post.createdAt)}</span><span>{getReadTime(post.content)} min read</span></div><h3>{post.title}</h3><p>{post.excerpt}</p><span className="post-read">Read article <ArrowRight size={15} /></span></Link>)}</div> : <div className="latest-post-card"><span className="post-card-meta">The journal</span><h3>New writing is on the way.</h3><p>I&apos;ll share notes and ideas here as I learn.</p></div>}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy"><span className="eyebrow">contact</span><p className="contact-overline">Have a question or an interesting idea?</p><h2 className="section-heading">I&apos;d be happy to hear from you.</h2><p>Feel free to reach out about technology, projects, learning, or just to connect.</p>
              <div className="contact-direct-links">
                <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer"><span>GitHub</span><strong>github.com/davbitwise</strong><ArrowUpRight size={16} /></a>
                <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><strong>linkedin.com/in/davbitwise</strong><ArrowUpRight size={16} /></a>
                <a href={`mailto:${siteConfig.email}`}><span>Email</span><strong>{siteConfig.email}</strong><ArrowUpRight size={16} /></a>
              </div>
            </div>
            <div className="contact-form-wrap"><div className="form-heading"><span>Prefer a form? Use this.</span><span className="form-required">* required fields</span></div><ContactForm /></div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
