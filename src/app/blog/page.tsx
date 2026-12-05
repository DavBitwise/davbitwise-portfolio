import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { formatPostDate, getPosts, getReadTime } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes, ideas, and lessons from Dawit Dereje's Computer Science and software journey.",
};

export default async function BlogPage() {
  const posts = await getPosts();
  return <><SiteHeader /><main className="inner-page"><section className="inner-hero"><div className="container"><span className="eyebrow">writing</span><h1>Notes from what<br />I&apos;m learning.</h1><p>Thoughts, practical lessons, and reflections from studying Computer Science and exploring software.</p></div></section><section className="section blog-list-section"><div className="container blog-list">{posts.length ? posts.map((post) => <Link className="blog-row" href={`/blog/${post.slug}`} key={post.id}><div className="blog-row-meta"><span>{formatPostDate(post.createdAt)}</span><span>{getReadTime(post.content)} min read</span></div><h2>{post.title}</h2><p>{post.excerpt}</p></Link>) : <div className="empty-state"><BookOpen size={24} /><p>New writing is on the way.</p></div>}</div></section></main><SiteFooter /></>;
}
