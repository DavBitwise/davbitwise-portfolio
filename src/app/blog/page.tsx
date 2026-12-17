import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WritingCard } from "@/components/writing-card";
import { getPosts } from "@/lib/content";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {title:"Writing",description:"Notes and practical lessons from Dawit's Computer Science and software journey."};

export default async function BlogPage() {
  const posts = await getPosts();
  return <><SiteHeader /><main id="main-content" className="sig-inner"><section id="top" className="sig-container sig-inner-heading"><h1>Notes &amp; writing<span>.</span></h1><p>Practical lessons from studying and building software.</p></section>
    <section className="sig-container sig-inner-list sig-writing-grid">{posts.length ? posts.map(post => <WritingCard key={post.id} post={post}/>) : <p className="sig-empty">New writing is on the way.</p>}</section>
  </main><SiteFooter /></>;
}
