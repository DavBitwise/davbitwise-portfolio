"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, FileText, FolderKanban, Inbox, LogOut, Pencil, Plus, RefreshCw, Search, Trash2, X, Mail, ExternalLink } from "lucide-react";
import { BrandWordmark } from "./brand-wordmark";

type Project = { id: number; title: string; description: string; stack: string[]; liveUrl: string | null; githubUrl: string | null; featured: boolean };
type Post = { id: number; title: string; slug: string; excerpt: string; content: string; published: boolean };
type Message = { id: number; name: string; email: string; subject: string | null; message: string; createdAt: string };
type Tab = "projects" | "posts" | "messages";
type Notice = { kind: "success" | "error"; text: string };

const sections = [
  { id: "projects", label: "Projects", icon: FolderKanban, description: "Manage the work displayed on your portfolio." },
  { id: "posts", label: "Writing", icon: FileText, description: "Create, edit and publish articles." },
  { id: "messages", label: "Inbox", icon: Inbox, description: "Read and respond to messages from your contact form." },
] as const;
const emptyProject = { title: "", description: "", stack: "", liveUrl: "", githubUrl: "", featured: false };
const emptyPost = { title: "", slug: "", excerpt: "", content: "", published: false };

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, { cache: "no-store", ...init });
  if (response.status === 401) {
    window.location.href = "/admin/login";
    throw new Error("Your session expired. Please sign in again.");
  }
  const result = await response.json().catch(() => null);
  if (!response.ok) throw new Error(response.status === 429 ? "Too many requests. Try again shortly." : result?.error || "The request failed. Please try again.");
  if (!result) throw new Error("Unexpected server response. Please try again.");
  return result as T;
}
function textMatches(query: string, ...values: (string | null)[]) {
  return values.join(" ").toLowerCase().includes(query.toLowerCase());
}
function dateLabel(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? "" : date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

export function AdminPanel() {
  const [tab, setTab] = useState<Tab>("projects");
  const [query, setQuery] = useState("");
  const [projects, setProjects] = useState<Project[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [projectForm, setProjectForm] = useState(emptyProject);
  const [postForm, setPostForm] = useState(emptyPost);
  const [editingProject, setEditingProject] = useState<number | null>(null);
  const [editingPost, setEditingPost] = useState<number | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);
  const editorRef = useRef<HTMLFormElement>(null);
  const launchRef = useRef<HTMLButtonElement>(null);

  async function loadAll() {
    setLoading(true); setLoadError("");
    try {
      const [p, a, m] = await Promise.all([
        requestJson<{items: Project[]}>("/api/admin?resource=projects"),
        requestJson<{items: Post[]}>("/api/admin?resource=posts"),
        requestJson<{items: Message[]}>("/api/admin?resource=messages"),
      ]);
      setProjects(p.items || []); setPosts(a.items || []); setMessages(m.items || []); setLoaded(true);
    } catch (error) { setLoadError(error instanceof Error ? error.message : "Could not load workspace."); }
    finally { setLoading(false); }
  }

  useEffect(() => { void loadAll(); }, []);
  useEffect(() => {
    if (editorOpen) editorRef.current?.querySelector<HTMLInputElement>("input")?.focus();
  }, [editorOpen, tab, editingProject, editingPost]);

  function changeTab(next: Tab) {
    if (busy || next === tab) return;
    setTab(next); setQuery(""); setEditorOpen(false); setNotice(null);
  }
  function closeEditor() {
    setEditorOpen(false); setEditingProject(null); setEditingPost(null);
    setProjectForm(emptyProject); setPostForm(emptyPost);
    requestAnimationFrame(() => launchRef.current?.focus());
  }
  function newItem() {
    setEditingProject(null); setEditingPost(null);
    setProjectForm(emptyProject); setPostForm(emptyPost); setEditorOpen(true); setNotice(null);
  }
  function editProject(project: Project) {
    setEditingProject(project.id);
    setProjectForm({ title: project.title, description: project.description, stack: project.stack.join(", "), liveUrl: project.liveUrl || "", githubUrl: project.githubUrl || "", featured: project.featured });
    setEditorOpen(true); setNotice(null);
  }
  function editPost(post: Post) {
    setEditingPost(post.id);
    setPostForm({ title: post.title, slug: post.slug, excerpt: post.excerpt, content: post.content, published: post.published });
    setEditorOpen(true); setNotice(null);
  }
  async function saveProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (busy) return;
    setBusy(true); setNotice(null);
    try {
      await requestJson("/api/admin?resource=projects", {
        method: editingProject ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...projectForm, stack: projectForm.stack.split(",").map(item => item.trim()).filter(Boolean), id: editingProject }),
      });
      closeEditor(); setNotice({kind: "success", text: "Project saved."}); await loadAll();
    } catch (e) { setNotice({kind:"error",text:e instanceof Error ? e.message : "Could not save project."}); }
    finally { setBusy(false); }
  }
  async function savePost(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (busy) return;
    setBusy(true); setNotice(null);
    try {
      await requestJson("/api/admin?resource=posts", {
        method: editingPost ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...postForm, id: editingPost }),
      });
      closeEditor(); setNotice({kind: "success", text: "Article saved."}); await loadAll();
    } catch (e) { setNotice({kind:"error",text:e instanceof Error ? e.message : "Could not save article."}); }
    finally { setBusy(false); }
  }
  async function removeItem(resource: Tab, id: number, name: string) {
    if (busy || !window.confirm('Delete "' + name + '"? This cannot be undone.')) return;
    setBusy(true); setNotice(null);
    try {
      await requestJson("/api/admin?resource=" + resource + "&id=" + id, { method: "DELETE" });
      if ((resource === "projects" && editingProject === id) || (resource === "posts" && editingPost === id)) closeEditor();
      setNotice({kind: "success", text:"Item deleted."}); await loadAll();
    } catch (e) { setNotice({kind:"error",text:e instanceof Error ? e.message : "Delete failed."}); }
    finally { setBusy(false); }
  }
  async function signOut() {
    if (busy) return;
    setBusy(true);
    try {
      const response = await fetch("/api/admin/logout", {method: "POST"});
      if (!response.ok) throw new Error("Sign out failed. Try again.");
      window.location.href = "/admin/login";
    } catch (e) { setNotice({kind:"error",text:e instanceof Error ? e.message : "Sign out failed."}); setBusy(false); }
  }

  const counts = { projects: projects.length, posts: posts.length, messages: messages.length };
  const section = sections.find(item => item.id === tab)!;
  const visibleProjects = projects.filter(p => textMatches(query, p.title, p.description, ...p.stack));
  const visiblePosts = posts.filter(p => textMatches(query, p.title, p.slug, p.excerpt));
  const visibleMessages = messages.filter(m => textMatches(query, m.name, m.email, m.subject, m.message));
  const visibleCount = tab === "projects" ? visibleProjects.length : tab === "posts" ? visiblePosts.length : visibleMessages.length;
  const active = tab === "projects" ? "project" : "article";
  const BlankIcon = section.icon;

  return (
    <div className="ws-shell">
      <aside className="ws-sidebar">
        <a href="/" className="ws-brand" aria-label="DAVBITWISE home"><BrandWordmark /></a>
        <div className="ws-owner"><span className="ws-avatar">D</span><div><strong>Dawit</strong><small>Owner workspace</small></div></div>
        <nav className="ws-nav" aria-label="Workspace">
          {sections.map(({id,label,icon:Icon}) => <button key={id} type="button" aria-current={tab === id ? "page" : undefined}
            onClick={() => changeTab(id)} disabled={busy} className={tab === id ? "ws-nav-link active" : "ws-nav-link"}>
            <Icon size={19} strokeWidth={1.8} /><span>{label}</span>{loaded && <small>{counts[id]}</small>}
          </button>)}
        </nav>
        <div className="ws-side-actions">
          <a href="/" target="_blank" rel="noopener noreferrer"><ExternalLink size={17} /> View website <ArrowUpRight size={15} /></a>
          <button type="button" onClick={() => void signOut()} disabled={busy}><LogOut size={17} /> Sign out</button>
        </div>
      </aside>

      <section className="ws-main" aria-label="Content workspace">
        <header className="ws-top">
          <div><p>Content workspace</p><h1>Dashboard</h1></div>
          <button className="ws-btn ws-secondary ws-refresh" type="button" disabled={loading || busy} onClick={() => void loadAll()}><RefreshCw size={16} className={loading ? "ws-spin" : ""} /> <span>Refresh</span></button>
        </header>

        <div className="ws-stats" aria-label="Content totals">
          {sections.map(({ id, label, icon: Icon }) => <button key={id} type="button" className="ws-stat" onClick={() => changeTab(id)} disabled={busy} aria-label={label + (loaded ? ": " + counts[id] : "")}>
            <div><span>{id === "posts" ? "Articles" : id === "messages" ? "Messages" : label}</span><strong>{loaded ? counts[id] : "—"}</strong></div>
            <div className={"ws-stat-icon ws-stat-" + id}><Icon size={22} strokeWidth={1.7} /></div>
            {id === "posts" && loaded && <small>{posts.filter(p => p.published).length} published · {posts.filter(p => !p.published).length} drafts</small>}
            {id === "projects" && loaded && <small>{projects.filter(p => p.featured).length} featured</small>}
            {id === "messages" && loaded && <small>Latest messages</small>}
          </button>)}
        </div>
        {notice && <div className={"ws-alert ws-alert-" + notice.kind} role={notice.kind === "error" ? "alert" : "status"}>{notice.kind === "error" ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}<span>{notice.text}</span><button className="ws-icon-btn" aria-label="Dismiss notice" onClick={() => setNotice(null)}><X size={16} /></button></div>}
        {loadError && <div className="ws-alert ws-alert-error" role="alert"><AlertCircle size={18} /><span>{loadError}</span><button className="ws-btn ws-secondary" onClick={() => void loadAll()} disabled={loading || busy}>Retry</button></div>}

        <div className="ws-section-top"><div><h2>{section.label}</h2><p>{section.description}</p></div>{tab !== "messages" && <button ref={launchRef} className="ws-btn ws-primary" type="button" onClick={newItem} disabled={busy || loading || !loaded || editorOpen}><Plus size={18} /> New {active}</button>}</div>
        {loading && !loaded ? <div className="ws-loading" role="status"><RefreshCw className="ws-spin" size={22} /> Loading workspace…</div> : loaded ? (
          <div className={"ws-content" + (editorOpen && tab !== "messages" ? " ws-editor-open" : "")}>
            <div className="ws-list">
              <div className="ws-list-toolbar"><div className="ws-search"><Search size={17} /><input aria-label={"Search " + section.label.toLowerCase()} placeholder={"Search " + section.label.toLowerCase() + "…"} value={query} onChange={e => setQuery(e.target.value)} />{query && <button className="ws-icon-btn" aria-label="Clear search" onClick={() => setQuery("")}><X size={15} /></button>}</div><small>{visibleCount} {query ? "of " + counts[tab] : "total"}</small></div>
              {visibleCount === 0 ? <div className="ws-empty"><BlankIcon size={32} strokeWidth={1.4} /><h3>{query ? "No matches" : tab === "messages" ? "Your inbox is empty" : "Nothing here yet"}</h3><p>{query ? "Try another search." : tab === "messages" ? "Contact form submissions will appear here." : "Add a " + active + " to get started."}</p></div> : null}

              {tab === "projects" && visibleProjects.map(p => <article className="ws-row" key={p.id}>
                <div className="ws-row-icon"><FolderKanban size={20} strokeWidth={1.7}/></div><div className="ws-row-copy"><div className="ws-row-title"><h3>{p.title}</h3>{p.featured && <span className="ws-pill ws-pill-featured">Featured</span>}</div><p>{p.description}</p><div className="ws-tech">{p.stack.map((tool,i) => <span key={tool + i}>{tool}</span>)}</div></div>
                <div className="ws-row-actions"><button className="ws-icon-btn" onClick={() => editProject(p)} disabled={busy} aria-label={"Edit " + p.title} title="Edit"><Pencil size={17}/></button><button className="ws-icon-btn ws-delete" disabled={busy} onClick={() => void removeItem("projects", p.id, p.title)} aria-label={"Delete " + p.title} title="Delete"><Trash2 size={17}/></button></div>
              </article>)}

              {tab === "posts" && visiblePosts.map(p => <article className="ws-row" key={p.id}>
                <div className="ws-row-icon"><FileText size={20} strokeWidth={1.7}/></div><div className="ws-row-copy"><div className="ws-row-title"><h3>{p.title}</h3><span className={"ws-pill " + (p.published ? "ws-pill-live" : "ws-pill-draft")}>{p.published ? "Published" : "Draft"}</span></div><p>{p.excerpt}</p><small className="ws-slug">/{p.slug}</small></div>
                <div className="ws-row-actions"><button className="ws-icon-btn" disabled={busy} onClick={() => editPost(p)} aria-label={"Edit " + p.title} title="Edit"><Pencil size={17}/></button><button className="ws-icon-btn ws-delete" disabled={busy} onClick={() => void removeItem("posts", p.id, p.title)} aria-label={"Delete " + p.title} title="Delete"><Trash2 size={17}/></button></div>
              </article>)}

              {tab === "messages" && visibleMessages.map(m => <article className="ws-message" key={m.id}>
                <div className="ws-message-header"><span className="ws-avatar ws-message-avatar">{m.name.trim().slice(0,1).toUpperCase() || "?"}</span><div><strong>{m.name}</strong><small>{m.email}</small></div><time dateTime={m.createdAt}>{dateLabel(m.createdAt)}</time></div><h3>{m.subject || "No subject"}</h3><p>{m.message}</p><div className="ws-message-actions"><a className="ws-btn ws-secondary" href={"mailto:" + m.email}><Mail size={16}/> Reply via email</a><button className="ws-icon-btn ws-delete" disabled={busy} onClick={() => void removeItem("messages",m.id,m.subject || m.name)} aria-label={"Delete message from " + m.name}><Trash2 size={17}/></button></div>
              </article>)}
            </div>

            {tab === "projects" && editorOpen && <form ref={editorRef} className="ws-editor" onSubmit={saveProject}>
              <div className="ws-editor-header"><h3>{editingProject ? "Edit project" : "New project"}</h3><button className="ws-icon-btn" type="button" onClick={closeEditor} disabled={busy} aria-label="Close editor"><X size={20}/></button></div>
              <label>Project name<input value={projectForm.title} onChange={e => setProjectForm({...projectForm,title:e.target.value})} required minLength={2} maxLength={100}/></label>
              <label>Description<textarea value={projectForm.description} onChange={e => setProjectForm({...projectForm,description:e.target.value})} required rows={4} minLength={10} maxLength={1000}/></label>
              <label>Tech stack <small>Comma separated</small><input value={projectForm.stack} onChange={e => setProjectForm({...projectForm,stack:e.target.value})} placeholder="Python, Next.js, PostgreSQL"/></label>
              <label>Live URL<input type="url" value={projectForm.liveUrl} onChange={e => setProjectForm({...projectForm,liveUrl:e.target.value})} placeholder="https://" maxLength={500}/></label>
              <label>GitHub URL<input type="url" value={projectForm.githubUrl} onChange={e => setProjectForm({...projectForm,githubUrl:e.target.value})} placeholder="https://github.com/..." maxLength={500}/></label>
              <label className="ws-check"><input type="checkbox" checked={projectForm.featured} onChange={e => setProjectForm({...projectForm,featured:e.target.checked})}/> Feature this project</label>
              <div className="ws-editor-actions"><button className="ws-btn ws-primary" disabled={busy}>{busy ? "Saving…" : "Save project"}</button><button className="ws-btn ws-secondary" type="button" disabled={busy} onClick={closeEditor}>Cancel</button></div>
            </form>}

            {tab === "posts" && editorOpen && <form ref={editorRef} className="ws-editor" onSubmit={savePost}>
              <div className="ws-editor-header"><h3>{editingPost ? "Edit article" : "New article"}</h3><button className="ws-icon-btn" type="button" onClick={closeEditor} disabled={busy} aria-label="Close editor"><X size={20}/></button></div>
              <label>Title<input value={postForm.title} onChange={e => setPostForm({...postForm,title:e.target.value})} required minLength={3} maxLength={180}/></label>
              <label>URL slug<input value={postForm.slug} onChange={e => setPostForm({...postForm,slug:e.target.value})} placeholder="my-first-article" required minLength={3} maxLength={180} pattern="[a-z0-9\-]+"/></label>
              <label>Short excerpt<textarea value={postForm.excerpt} onChange={e => setPostForm({...postForm,excerpt:e.target.value})} rows={3} required minLength={10} maxLength={300}/></label>
              <label>Article content<textarea value={postForm.content} onChange={e => setPostForm({...postForm,content:e.target.value})} rows={10} required minLength={20} maxLength={30000} placeholder="Separate paragraphs with a blank line."/></label>
              <label className="ws-check"><input type="checkbox" checked={postForm.published} onChange={e => setPostForm({...postForm,published:e.target.checked})}/> Publish this article</label>
              <div className="ws-editor-actions"><button className="ws-btn ws-primary" disabled={busy}>{busy ? "Saving…" : "Save article"}</button><button className="ws-btn ws-secondary" type="button" disabled={busy} onClick={closeEditor}>Cancel</button></div>
            </form>}
          </div>
        ) : null}
      </section>
    </div>
  );
}
