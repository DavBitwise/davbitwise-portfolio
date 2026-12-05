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
  return <><SiteHeader /><main className="article-page"><div className="container article-container"><Link className="back-link" href="/blog"><ArrowLeft size={16} /> Back to writing</Link><span className="eyebrow">field notes</span><h1>{post.title}</h1><div className="article-meta"><span>{formatPostDate(post.createdAt)}</span><span>{getReadTime(post.content)} min read</span></div><p className="article-excerpt">{post.excerpt}</p><div className="article-divider" /><article className="article-content">{post.content.split("\n\n").map((paragraph, index) => <p key={index}>{paragraph}</p>)}</article><div className="article-end"><span>end of article</span><Link href="/projects">Explore the work <ArrowUpRight size={15} /></Link></div></div></main><SiteFooter /></>;
}
