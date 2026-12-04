import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getPosts } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Writing", description: "Notes, tutorials and lessons from the Davbitwise development journey." };

export default async function BlogPage() {
  const posts = await getPosts();
  return <><SiteHeader /><main className="inner-page"><section className="inner-hero"><div className="container"><span className="eyebrow">THE JOURNAL / 02</span><h1>Thoughts from the <span>learning process.</span></h1><p>Notes about programming, problem-solving, building projects and growing as a developer.</p></div></section><section className="section blog-list-section"><div className="container blog-list">{posts.length ? posts.map((post, index) => <Link className="blog-row" href={`/blog/${post.slug}`} key={post.id}><span className="blog-row-index">{String(index + 1).padStart(2, "0")}</span><div><span className="eyebrow">FIELD NOTES</span><h2>{post.title}</h2><p>{post.excerpt}</p></div><ArrowUpRight className="blog-row-arrow" size={22} /></Link>) : <div className="empty-state"><BookOpen size={24} /><p>New writing is on the way.</p></div>}</div></section></main><SiteFooter /></>;
}
