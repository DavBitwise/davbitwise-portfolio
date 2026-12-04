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
    id: 1,
    title: "DavetGen",
    description:
      "An evolving Telegram bot project built with Python and aiogram, deployed on Render. A practical playground for bot design, automation and product thinking.",
    stack: ["Python", "aiogram", "Render"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
  {
    id: 2,
    title: "Davbitwise Portfolio",
    description:
      "This website: a responsive full-stack developer portfolio with a private content dashboard, PostgreSQL-backed projects and writing, and a server-side contact form.",
    stack: ["Next.js", "TypeScript", "Neon", "Vercel"],
    liveUrl: null,
    githubUrl: null,
    featured: false,
  },
];

const fallbackPosts: Post[] = [
  {
    id: 1,
    title: "Learning in public: building one project at a time",
    slug: "learning-in-public",
    excerpt:
      "A short note on turning Computer Science concepts into practical projects, documenting the process and learning by shipping.",
    content:
      "Computer Science becomes much easier to understand when ideas move beyond notes and into working software.\n\nMy approach is to choose a small problem, break it into clear steps, build a first version, test it and improve it. Each project teaches something different: debugging, architecture, user experience, deployment or simply how to ask better questions.\n\nThis blog is where I will document those lessons as I keep learning and building.",
    published: true,
  },
];

export async function getProjects(): Promise<Project[]> {
  const sql = getSql();
  if (!sql) return fallbackProjects;
  try {
    const rows = await sql`
      SELECT id, title, description, stack, live_url AS "liveUrl",
             github_url AS "githubUrl", featured, created_at AS "createdAt"
      FROM projects ORDER BY featured DESC, created_at DESC
    `;
    return rows as Project[];
  } catch {
    return fallbackProjects;
  }
}

export async function getPosts(): Promise<Post[]> {
  const sql = getSql();
  if (!sql) return fallbackPosts;
  try {
    const rows = await sql`
      SELECT id, title, slug, excerpt, content, published,
             created_at AS "createdAt"
      FROM posts WHERE published = true ORDER BY created_at DESC
    `;
    return rows as Post[];
  } catch {
    return fallbackPosts;
  }
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const sql = getSql();
  if (sql) {
    try {
      const rows = await sql`
        SELECT id, title, slug, excerpt, content, published,
               created_at AS "createdAt"
        FROM posts WHERE slug = ${slug} AND published = true LIMIT 1
      `;
      return (rows[0] as Post | undefined) ?? null;
    } catch {
      return fallbackPosts.find((post) => post.slug === slug) ?? null;
    }
  }
  return fallbackPosts.find((post) => post.slug === slug) ?? null;
}
