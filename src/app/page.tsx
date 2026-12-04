import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Code2, Cpu, Database, Github, Globe2, Layers3, Mail, Sparkles, Terminal, Workflow, Zap } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProjectCard } from "@/components/project-card";
import { ContactForm } from "@/components/contact-form";
import { getPosts, getProjects } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  const featured = projects.slice(0, 2);
  const latestPost = posts[0];

  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero-section" id="top">
          <div className="hero-orb hero-orb-one" /><div className="hero-orb hero-orb-two" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="availability"><span className="availability-dot" /> AVAILABLE FOR LEARNING, COLLABORATION & NEW IDEAS</div>
              <p className="hero-kicker">HELLO, WORLD. I&apos;M BUILDING WITH PURPOSE.</p>
              <h1>Turning ideas into <span>digital reality.</span></h1>
              <p className="hero-description">I&apos;m a third-year Computer Science student exploring the space between code and creativity — building useful software, learning out loud and making the web a little better.</p>
              <div className="hero-actions"><Link className="button button-primary" href="/projects">Explore my work <ArrowUpRight size={17} /></Link><Link className="button button-ghost" href="#contact">Let&apos;s connect <ArrowRight size={17} /></Link></div>
              <div className="hero-meta"><span><span className="meta-line" /> BASED IN THE DIGITAL WORLD</span><span>CS STUDENT · BUILDER · PROBLEM SOLVER</span></div>
            </div>
            <div className="hero-visual">
              <div className="code-window">
                <div className="code-window-top"><div className="window-dots"><i /><i /><i /></div><span>developer.ts</span><span className="window-live">● LIVE</span></div>
                <div className="code-body">
                  <div className="code-line"><span className="line-no">01</span><span><b className="code-purple">const</b> <b className="code-green">developer</b> = {'{'}</span></div>
                  <div className="code-line indent"><span className="line-no">02</span><span>name: <b className="code-yellow">&quot;Curious mind&quot;</b>,</span></div>
                  <div className="code-line indent"><span className="line-no">03</span><span>focus: [<b className="code-yellow">&quot;Web&quot;</b>, <b className="code-yellow">&quot;Python&quot;</b>],</span></div>
                  <div className="code-line indent"><span className="line-no">04</span><span>status: <b className="code-yellow">&quot;Always learning&quot;</b>,</span></div>
                  <div className="code-line indent"><span className="line-no">05</span><span>coffee: <b className="code-orange">true</b>,</span></div>
                  <div className="code-line"><span className="line-no">06</span><span>{'}'};</span></div>
                  <div className="code-spacer" />
                  <div className="code-line"><span className="line-no">07</span><span><b className="code-purple">while</b> (learning) {'{'}</span></div>
                  <div className="code-line indent"><span className="line-no">08</span><span>buildSomethingUseful();</span></div>
                  <div className="code-line indent"><span className="line-no">09</span><span>getBetterEveryDay();</span></div>
                  <div className="code-line"><span className="line-no">10</span><span>{'}'}</span></div>
                  <div className="code-cursor" />
                </div>
                <div className="code-window-bottom"><span><span className="status-green" /> TypeScript</span><span>UTF-8</span><span>Ln 10, Col 2</span></div>
              </div>
              <div className="floating-chip chip-top"><Sparkles size={15} /> CREATIVE THINKING</div>
              <div className="floating-chip chip-bottom"><Terminal size={15} /> <span>git commit -m &quot;keep building&quot;</span></div>
              <div className="hero-visual-index">DV / 001</div>
            </div>
          </div>
          <div className="container hero-scroll"><span>SCROLL TO EXPLORE</span><ArrowDown size={16} /></div>
        </section>

        <section className="intro-strip"><div className="container intro-strip-inner"><span>CODE WITH INTENTION</span><i /><span>DESIGN WITH CLARITY</span><i /><span>LEARN WITHOUT LIMITS</span><i /><span>BUILD WHAT MATTERS</span></div></section>

        <section className="section about-section" id="about">
          <div className="container section-grid">
            <div className="section-label"><span className="eyebrow">01 / ABOUT ME</span><span className="section-label-line" /></div>
            <div className="section-main">
              <p className="section-overline">A STUDENT WITH A BUILDER&apos;S MINDSET</p>
              <h2 className="section-heading">I&apos;m not just learning how technology works. <span>I&apos;m learning how to make it work for people.</span></h2>
              <div className="about-columns"><p>I&apos;m currently in my third year of Computer Science, building a strong foundation in programming, software development and problem-solving. I enjoy taking concepts from class and turning them into real, usable projects.</p><p>My interests sit around Python, web technologies, automation and clean digital experiences. I believe the best way to grow is to stay curious, build consistently and share what I learn.</p></div>
              <Link className="text-link" href="/projects">A little more about what I build <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="container">
            <div className="section-heading-row"><div><span className="eyebrow">02 / TOOLKIT</span><h2 className="section-heading">Tools I use to <span>make things happen.</span></h2></div><p className="section-side-note">A growing toolkit, shaped by coursework, experiments and projects.</p></div>
            <div className="skills-grid">
              <div className="skill-card"><div className="skill-icon"><Code2 size={21} /></div><span className="skill-index">01</span><h3>Programming</h3><p>Writing clear logic and solving problems one function at a time.</p><div className="tag-list"><span className="tag">Python</span><span className="tag">JavaScript</span><span className="tag">TypeScript</span></div></div>
              <div className="skill-card"><div className="skill-icon"><Globe2 size={21} /></div><span className="skill-index">02</span><h3>Web development</h3><p>Building responsive interfaces and useful full-stack experiences.</p><div className="tag-list"><span className="tag">HTML</span><span className="tag">CSS</span><span className="tag">React</span><span className="tag">Next.js</span></div></div>
              <div className="skill-card"><div className="skill-icon"><Database size={21} /></div><span className="skill-index">03</span><h3>Data & backend</h3><p>Learning how applications store, process and deliver information.</p><div className="tag-list"><span className="tag">SQL</span><span className="tag">PostgreSQL</span><span className="tag">REST APIs</span></div></div>
              <div className="skill-card"><div className="skill-icon"><Workflow size={21} /></div><span className="skill-index">04</span><h3>Tools & workflow</h3><p>Using modern tools to iterate, collaborate and ship projects.</p><div className="tag-list"><span className="tag">Git</span><span className="tag">GitHub</span><span className="tag">Vercel</span><span className="tag">Render</span></div></div>
            </div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading-row"><div><span className="eyebrow">03 / AREAS I CAN HELP WITH</span><h2 className="section-heading">Turning technical ideas <span>into useful tools.</span></h2></div><p className="section-side-note">The kinds of problems and projects I enjoy exploring with people.</p></div>
            <div className="services-grid">
              <article className="service-card"><span className="service-index">01 / WEB</span><div className="service-icon"><Globe2 size={21} /></div><h3>Web experiences</h3><p>Responsive portfolio sites, landing pages and full-stack web applications with a clear, thoughtful user experience.</p><span className="service-arrow"><ArrowUpRight size={17} /></span></article>
              <article className="service-card"><span className="service-index">02 / PYTHON</span><div className="service-icon"><Braces size={21} /></div><h3>Python development</h3><p>Small tools, scripts, bots and backend workflows that remove repetitive work and make processes simpler.</p><span className="service-arrow"><ArrowUpRight size={17} /></span></article>
              <article className="service-card"><span className="service-index">03 / SYSTEMS</span><div className="service-icon"><Workflow size={21} /></div><h3>Automation & APIs</h3><p>Connecting services, working with APIs and experimenting with practical automations that solve real problems.</p><span className="service-arrow"><ArrowUpRight size={17} /></span></article>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="container">
            <div className="section-heading-row"><div><span className="eyebrow">04 / SELECTED WORK</span><h2 className="section-heading">A few things I&apos;ve <span>been building.</span></h2></div><Link className="text-link desktop-link" href="/projects">View all projects <ArrowUpRight size={16} /></Link></div>
            <div className="projects-grid">{featured.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>
            <Link className="text-link mobile-link" href="/projects">View all projects <ArrowUpRight size={16} /></Link>
          </div>
        </section>

        <section className="section approach-section">
          <div className="container approach-inner">
            <div><span className="eyebrow">05 / HOW I WORK</span><h2 className="section-heading">Small steps.<br /><span>Real progress.</span></h2></div>
            <div className="approach-list">
              <div className="approach-item"><span>01</span><div><h3>Understand the problem</h3><p>Start with the person, the goal and the reason the work matters.</p></div><Cpu size={20} /></div>
              <div className="approach-item"><span>02</span><div><h3>Build a thoughtful solution</h3><p>Keep the architecture understandable and the experience simple.</p></div><Layers3 size={20} /></div>
              <div className="approach-item"><span>03</span><div><h3>Test, learn, improve</h3><p>Ship a useful version, learn from it and make the next one better.</p></div><Zap size={20} /></div>
            </div>
          </div>
        </section>

        <section className="section writing-section" id="writing">
          <div className="container writing-inner"><div><span className="eyebrow">06 / NOTES FROM THE JOURNEY</span><h2 className="section-heading">Learning is better <span>when it&apos;s shared.</span></h2><p className="writing-intro">Thoughts, tutorials and lessons from the process of becoming a better developer.</p></div>
            {latestPost ? <Link className="latest-post-card" href={`/blog/${latestPost.slug}`}><span className="post-card-label">LATEST ARTICLE <ArrowUpRight size={15} /></span><h3>{latestPost.title}</h3><p>{latestPost.excerpt}</p><span className="post-read">Read article <ArrowRight size={15} /></span></Link> : <Link className="latest-post-card" href="/blog"><span className="post-card-label">THE JOURNAL</span><h3>Notes from the build process.</h3><p>Writing about code, ideas and the lessons learned along the way.</p><span className="post-read">Visit the journal <ArrowRight size={15} /></span></Link>}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container contact-grid"><div className="contact-copy"><span className="eyebrow">07 / GET IN TOUCH</span><p className="contact-overline">HAVE A PROJECT OR AN IDEA?</p><h2 className="section-heading">Let&apos;s make <span>something meaningful.</span></h2><p>I&apos;m always interested in thoughtful conversations, interesting projects and opportunities to learn with other builders.</p><div className="contact-direct"><div className="contact-icon"><Mail size={18} /></div><div><span>THE BEST WAY TO REACH ME</span><strong>Send a message using the form</strong></div></div></div><div className="contact-form-wrap"><div className="form-heading"><span>DROP ME A NOTE</span><span className="form-required">* REQUIRED FIELDS</span></div><ContactForm /></div></div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
