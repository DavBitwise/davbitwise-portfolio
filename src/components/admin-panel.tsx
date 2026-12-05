"use client";

import { FormEvent, useEffect, useState } from "react";
import { ArrowUpRight, FileText, FolderKanban, Inbox, LogOut, Pencil, Plus, RefreshCw, Trash2 } from "lucide-react";
type Project = { id: number; title: string; description: string; stack: string[]; liveUrl: string | null; githubUrl: string | null; featured: boolean };
type Post = { id: number; title: string; slug: string; excerpt: string; content: string; published: boolean };
type Message = { id: number; name: string; email: string; subject: string | null; message: string; createdAt: string };
type Tab = "projects" | "posts" | "messages";

const emptyProject = { title: "", description: "", stack: "", liveUrl: "", githubUrl: "", featured: false };
const emptyPost = { title: "", slug: "", excerpt: "", content: "", published: false };

export function AdminPanel() {
  const [tab, setTab] = useState<Tab>("projects");
  const [projects, setProjects] = useState<Project[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [projectForm, setProjectForm] = useState(emptyProject);
  const [postForm, setPostForm] = useState(emptyPost);
  const [editingProject, setEditingProject] = useState<number | null>(null);
  const [editingPost, setEditingPost] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  async function loadAll() {
    setLoading(true);
    try {
      const [projectResponse, postResponse, messageResponse] = await Promise.all([
        fetch("/api/admin?resource=projects", { cache: "no-store" }),
        fetch("/api/admin?resource=posts", { cache: "no-store" }),
        fetch("/api/admin?resource=messages", { cache: "no-store" }),
      ]);
      if ([projectResponse, postResponse, messageResponse].some((response) => response.status === 401)) {
        window.location.href = "/admin/login";
        return;
      }
      const [projectData, postData, messageData] = await Promise.all([projectResponse.json(), postResponse.json(), messageResponse.json()]);
      if (!projectResponse.ok || !postResponse.ok || !messageResponse.ok) throw new Error("Could not load dashboard data. Check your database setup.");
      setProjects(projectData.items || []);
      setPosts(postData.items || []);
      setMessages(messageData.items || []);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not load dashboard data.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void loadAll(); }, []);

  async function saveProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true); setNotice("");
    try {
      const response = await fetch("/api/admin?resource=projects", {
        method: editingProject ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...projectForm, stack: projectForm.stack.split(",").map((item) => item.trim()).filter(Boolean), id: editingProject }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not save project.");
      setProjectForm(emptyProject); setEditingProject(null); setNotice("Project saved."); await loadAll();
    } catch (error) { setNotice(error instanceof Error ? error.message : "Could not save project."); }
    finally { setSaving(false); }
  }

  async function savePost(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true); setNotice("");
    try {
      const response = await fetch("/api/admin?resource=posts", {
        method: editingPost ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...postForm, id: editingPost }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not save article.");
      setPostForm(emptyPost); setEditingPost(null); setNotice("Article saved."); await loadAll();
    } catch (error) { setNotice(error instanceof Error ? error.message : "Could not save article."); }
    finally { setSaving(false); }
  }

  async function removeItem(resource: "projects" | "posts" | "messages", id: number) {
    if (!window.confirm("Delete this item? This cannot be undone.")) return;
    const response = await fetch(`/api/admin?resource=${resource}&id=${id}`, { method: "DELETE" });
    const result = await response.json();
    if (!response.ok) { setNotice(result.error || "Delete failed."); return; }
    setNotice("Item deleted."); await loadAll();
  }

  function editProject(project: Project) {
    setTab("projects"); setEditingProject(project.id);
    setProjectForm({ title: project.title, description: project.description, stack: project.stack.join(", "), liveUrl: project.liveUrl || "", githubUrl: project.githubUrl || "", featured: project.featured });
  }

  function editPost(post: Post) {
    setTab("posts"); setEditingPost(post.id);
    setPostForm({ title: post.title, slug: post.slug, excerpt: post.excerpt, content: post.content, published: post.published });
  }

  async function signOut() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-side-brand"><span className="brand-mark">d<span>.</span></span><span>DAVBITWISE</span></div>
        <span className="admin-side-label">WORKSPACE</span>
        <button className={tab === "projects" ? "admin-nav active" : "admin-nav"} onClick={() => setTab("projects")}><FolderKanban size={17} /> Projects <span>{projects.length}</span></button>
        <button className={tab === "posts" ? "admin-nav active" : "admin-nav"} onClick={() => setTab("posts")}><FileText size={17} /> Writing <span>{posts.length}</span></button>
        <button className={tab === "messages" ? "admin-nav active" : "admin-nav"} onClick={() => setTab("messages")}><Inbox size={17} /> Inbox <span>{messages.length}</span></button>
        <div className="admin-side-bottom"><a href="/" target="_blank" rel="noreferrer">View website <ArrowUpRight size={15} /></a><button onClick={signOut}><LogOut size={16} /> Sign out</button></div>
      </aside>

      <section className="admin-main">
        <div className="admin-topbar"><div><span className="eyebrow">PRIVATE WORKSPACE</span><h1>Dashboard</h1></div><button className="icon-button" onClick={() => void loadAll()} aria-label="Refresh dashboard"><RefreshCw size={17} /></button></div>
        <div className="admin-stats">
          <div className="admin-stat"><span>PROJECTS</span><strong>{projects.length}</strong><FolderKanban size={18} /></div>
          <div className="admin-stat"><span>ARTICLES</span><strong>{posts.length}</strong><FileText size={18} /></div>
          <div className="admin-stat"><span>MESSAGES</span><strong>{messages.length}</strong><Inbox size={18} /></div>
        </div>
        {notice && <p className="admin-notice">{notice}</p>}
        {loading ? <div className="admin-loading"><RefreshCw className="spin" size={20} /> Loading workspace...</div> : (
          <>
            {tab === "projects" && <div className="admin-content-grid">
              <div className="admin-list-panel"><div className="admin-panel-heading"><div><span className="eyebrow">PORTFOLIO</span><h2>Projects</h2></div><span className="count-pill">{projects.length} total</span></div>
                {projects.length === 0 ? <p className="empty-state">No projects yet. Add your first one using the form.</p> : projects.map((project) => <div className="admin-item" key={project.id}><div className="admin-item-copy"><strong>{project.title}</strong><p>{project.description}</p><small>{project.stack.join(" · ")}{project.featured ? " · FEATURED" : ""}</small></div><div className="admin-item-actions"><button onClick={() => editProject(project)} aria-label="Edit project"><Pencil size={15} /></button><button onClick={() => void removeItem("projects", project.id)} aria-label="Delete project"><Trash2 size={15} /></button></div></div>)}
              </div>
              <form className="admin-form-panel" onSubmit={saveProject}><span className="eyebrow">{editingProject ? "UPDATE ENTRY" : "NEW ENTRY"}</span><h2>{editingProject ? "Edit project" : "Add a project"}</h2>
                <label>Project name<input value={projectForm.title} onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })} required maxLength={100} /></label>
                <label>Description<textarea value={projectForm.description} onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })} required rows={4} maxLength={1000} /></label>
                <label>Tech stack <small>Comma separated</small><input value={projectForm.stack} onChange={(e) => setProjectForm({ ...projectForm, stack: e.target.value })} placeholder="Python, Next.js, PostgreSQL" /></label>
                <label>Live URL<input type="url" value={projectForm.liveUrl} onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })} placeholder="https://" /></label>
                <label>GitHub URL<input type="url" value={projectForm.githubUrl} onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })} placeholder="https://github.com/..." /></label>
                <label className="check-label"><input type="checkbox" checked={projectForm.featured} onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })} /> Feature this project</label>
                <div className="admin-form-actions"><button className="button button-primary" disabled={saving}>{saving ? "Saving..." : <><Plus size={16} /> {editingProject ? "Update project" : "Add project"}</>}</button>{editingProject && <button className="button button-ghost" type="button" onClick={() => { setEditingProject(null); setProjectForm(emptyProject); }}>Cancel</button>}</div>
              </form>
            </div>}

            {tab === "posts" && <div className="admin-content-grid">
              <div className="admin-list-panel"><div className="admin-panel-heading"><div><span className="eyebrow">JOURNAL</span><h2>Articles</h2></div><span className="count-pill">{posts.length} total</span></div>
                {posts.length === 0 ? <p className="empty-state">No articles yet. Draft your first one.</p> : posts.map((post) => <div className="admin-item" key={post.id}><div className="admin-item-copy"><strong>{post.title}</strong><p>{post.excerpt}</p><small>/{post.slug} · {post.published ? "PUBLISHED" : "DRAFT"}</small></div><div className="admin-item-actions"><button onClick={() => editPost(post)} aria-label="Edit article"><Pencil size={15} /></button><button onClick={() => void removeItem("posts", post.id)} aria-label="Delete article"><Trash2 size={15} /></button></div></div>)}
              </div>
              <form className="admin-form-panel" onSubmit={savePost}><span className="eyebrow">{editingPost ? "UPDATE ENTRY" : "NEW ENTRY"}</span><h2>{editingPost ? "Edit article" : "Write an article"}</h2>
                <label>Title<input value={postForm.title} onChange={(e) => setPostForm({ ...postForm, title: e.target.value })} required maxLength={180} /></label>
                <label>URL slug<input value={postForm.slug} onChange={(e) => setPostForm({ ...postForm, slug: e.target.value })} placeholder="my-first-article" required pattern="[a-z0-9-]+" /></label>
                <label>Short excerpt<textarea value={postForm.excerpt} onChange={(e) => setPostForm({ ...postForm, excerpt: e.target.value })} rows={2} required maxLength={300} /></label>
                <label>Article content<textarea className="article-editor" value={postForm.content} onChange={(e) => setPostForm({ ...postForm, content: e.target.value })} rows={9} required maxLength={30000} placeholder="Write your article. Separate paragraphs with a blank line." /></label>
                <label className="check-label"><input type="checkbox" checked={postForm.published} onChange={(e) => setPostForm({ ...postForm, published: e.target.checked })} /> Publish this article</label>
                <div className="admin-form-actions"><button className="button button-primary" disabled={saving}>{saving ? "Saving..." : <><Plus size={16} /> {editingPost ? "Update article" : "Save article"}</>}</button>{editingPost && <button className="button button-ghost" type="button" onClick={() => { setEditingPost(null); setPostForm(emptyPost); }}>Cancel</button>}</div>
              </form>
            </div>}

            {tab === "messages" && <div className="admin-list-panel inbox-panel"><div className="admin-panel-heading"><div><span className="eyebrow">CONTACT FORM</span><h2>Inbox</h2></div><span className="count-pill">{messages.length} messages</span></div>
              {messages.length === 0 ? <p className="empty-state">No messages yet. New contact form submissions will appear here.</p> : messages.map((message) => <article className="message-card" key={message.id}><div className="message-card-top"><strong>{message.name}</strong><a href={`mailto:${message.email}`}>{message.email} <ArrowUpRight size={13} /></a><time>{new Date(message.createdAt).toLocaleString()}</time></div><h3>{message.subject || "No subject"}</h3><p>{message.message}</p><button onClick={() => void removeItem("messages", message.id)} aria-label="Delete message"><Trash2 size={15} /></button></article>)}
            </div>}
          </>
        )}
      </section>
    </div>
  );
}
