import { cache } from "react";
import { unstable_cache } from "next/cache";
import { getSql } from "@/lib/db";

export type Project = {
  id: number;
  title: string;
  description: string;
  stack: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  featured: boolean;
  createdAt?: string;
};

export type Post = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  published: boolean;
  createdAt?: string;
};

const fallbackProjects: Project[] = [
  {
    id: 2,
    title: "Davbitwise Portfolio",
    description:
      "A personal website and full-stack content workspace built to share my work, writing, and ideas. It includes a responsive Next.js frontend, a private content dashboard, Neon PostgreSQL, and a contact form.",
    stack: ["Next.js", "TypeScript", "Neon PostgreSQL", "Vercel"],
    liveUrl: "https://davbitwise-portfolio.vercel.app",
    githubUrl: "https://github.com/davbitwise/davbitwise-portfolio",
    featured: true,
    createdAt: "2026-12-05T00:00:00.000Z",
  },
];

const fallbackPosts: Post[] = [
  {
    id: 3,
    title: "Deploying a Next.js portfolio with Neon and Vercel",
    slug: "deploying-nextjs-portfolio-neon-vercel",
    excerpt:
      "Notes from connecting a Next.js portfolio to Neon PostgreSQL, publishing through GitHub, and deploying it with Vercel.",
    content: `This portfolio started as a Next.js project on my computer. I wanted it to be more than a static page, so I connected it to Neon PostgreSQL for projects, articles, and contact messages, and added a private admin area to manage the content.

Getting it online also meant learning the deployment path: keeping local secrets in .env.local, adding production variables in Vercel, pushing the source through GitHub, and pointing my Name.com domain at the DNS records Vercel provides.

The process showed me that a working application is more than its components. Configuration, database schema, deployment, and domain settings all matter. I am still improving the site and documenting what I learn as I go.`,
    published: true,
    createdAt: "2026-12-05T00:00:00.000Z",
  },
  {
    id: 1,
    title: "Learning in public: building one project at a time",
    slug: "learning-in-public",
    excerpt:
      "Why I use practical projects to connect Computer Science concepts with working software, and keep notes on what I learn.",
    content: `Learning by building helps me see where a Computer Science concept meets a real constraint. This portfolio has pushed me to think about more than the code itself: how a page presents information, where content is stored, and what needs to be configured before deployment.

I keep notes on the problems I run into and the fixes that work, so the next project can start with a little more experience. Some lessons come from a feature that works; others come from a configuration mistake or a deployment that needs another try.

This site is where my projects and notes live. I will keep adding to it as I study, build, test, and learn.`,
    published: true,
    createdAt: "2026-12-04T00:00:00.000Z",
  },
];

function isPublicProject(project: Project) {
  const searchable = `${project.title} ${project.description} ${project.stack.join(" ")}`;
  return !/davetgen/i.test(searchable);
}

function isPublicPost(post: Post) {
  const searchable = `${post.title} ${post.slug} ${post.excerpt} ${post.content}`;
  return !/davetgen/i.test(searchable);
}

export function getReadTime(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function formatPostDate(value?: string): string {
  if (!value) return "Build note";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Build note";
  return new Intl.DateTimeFormat("en", { month: "short", year: "numeric" }).format(date);
}

// Cache only public, successful reads; never cache admin data or contact messages.
// Successful admin writes invalidate these tags (see the admin API).
const readProjects = unstable_cache(async (): Promise<Project[]> => {
  const sql = getSql();
  if (!sql) throw new Error("Database not configured");
  const rows = await sql`
    SELECT id, title, description, stack, live_url AS "liveUrl",
           github_url AS "githubUrl", featured, created_at AS "createdAt"
    FROM projects
    WHERE lower(title) NOT LIKE '%davetgen%'
      AND lower(description) NOT LIKE '%davetgen%'
    ORDER BY featured DESC, created_at DESC, id DESC
  `;
  return (rows as Project[]).filter(isPublicProject);
}, ["public-projects-v1"], { revalidate: 60, tags: ["public-projects"] });

const readPosts = unstable_cache(async (): Promise<Post[]> => {
  const sql = getSql();
  if (!sql) throw new Error("Database not configured");
  const rows = await sql`
    SELECT id, title, slug, excerpt, content, published,
           created_at AS "createdAt"
    FROM posts
    WHERE published = true
      AND lower(title) NOT LIKE '%davetgen%'
      AND lower(slug) NOT LIKE '%davetgen%'
      AND lower(content) NOT LIKE '%davetgen%'
    ORDER BY created_at DESC, id DESC
  `;
  return (rows as Post[]).filter(isPublicPost);
}, ["public-posts-v1"], { revalidate: 60, tags: ["public-posts"] });

const readPost = unstable_cache(async (slug: string): Promise<Post | null> => {
  const sql = getSql();
  if (!sql) throw new Error("Database not configured");
  const rows = await sql`
    SELECT id, title, slug, excerpt, content, published,
           created_at AS "createdAt"
    FROM posts
    WHERE slug = ${slug} AND published = true
      AND lower(title) NOT LIKE '%davetgen%'
      AND lower(content) NOT LIKE '%davetgen%'
    LIMIT 1
  `;
  const post = (rows[0] as Post | undefined) ?? null;
  return post && isPublicPost(post) ? post : null;
}, ["public-post-by-slug-v1"], { revalidate: 60, tags: ["public-posts"] });

export const getProjects = cache(async (): Promise<Project[]> => {
  try { return await readProjects(); } catch { return fallbackProjects; }
});

export const getPosts = cache(async (): Promise<Post[]> => {
  try { return await readPosts(); } catch { return fallbackPosts; }
});

export const getPostBySlug = cache(async (slug: string): Promise<Post | null> => {
  try { return await readPost(slug); } catch {
    const post = fallbackPosts.find((item) => item.slug === slug) ?? null;
    return post && isPublicPost(post) ? post : null;
  }
});
