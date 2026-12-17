import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { formatPostDate, getPostBySlug, getReadTime } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  return post ? { title: post.title, description: post.excerpt } : { title: "Article not found" };
}
export const dynamic = "force-dynamic";
export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();
  return <><SiteHeader /><main id="main-content" className="sig-article">
    <div className="sig-article-container" id="top">
      <Link href="/blog" className="glass-control glass-secondary"><ArrowLeft size={18} /> Back to writing</Link>
      <div className="sig-writing-meta"><time dateTime={post.createdAt}>{formatPostDate(post.createdAt)}</time><span>{getReadTime(post.content)} min read</span></div>
      <h1>{post.title}</h1>
      <p className="sig-article-excerpt">{post.excerpt}</p>
      <article className="sig-article-body">{post.content.split("\n\n").map((paragraph,index)=><p key={index}>{paragraph}</p>)}</article>
      <div className="sig-article-end"><Link href="/projects" className="glass-control glass-secondary">Explore the work <ArrowUpRight size={18}/></Link></div>
    </div>
  </main><SiteFooter /></>;
}
