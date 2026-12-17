import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatPostDate, getReadTime, type Post } from "@/lib/content";

export function WritingCard({post}: {post: Post}) {
  return (
    <Link href={`/blog/${post.slug}`} className="sig-writing-card" data-reveal>
      <div className="sig-writing-meta"><time dateTime={post.createdAt}>{formatPostDate(post.createdAt)}</time><span>{getReadTime(post.content)} min read</span></div>
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <div className="sig-writing-bottom"><span>Read article</span><span className="sig-arrow-circle"><ArrowUpRight size={20} aria-hidden="true" /></span></div>
    </Link>
  );
}
