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
      "A Telegram bot built with Python and aiogram, deployed on Render. An ongoing project for exploring bot interactions, automation and practical product development.",
    stack: ["Python", "aiogram", "Render"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
  {
    id: 2,
    title: "Davbitwise Portfolio",
    description:
      "A full-stack personal portfolio with a private content dashboard, Neon PostgreSQL for projects and writing, and a server-side contact form.",
    stack: ["Next.js", "TypeScript", "Neon", "Vercel"],
    liveUrl: "https://davbitwise.dev",
    githubUrl: "https://github.com/davbitwise/davbitwise-portfolio",
    featured: false,
  },
];

const fallbackPosts: Post[] = [
  {
    id: 3,
    title: "Deploying a Next.js portfolio with Neon and Vercel",
    slug: "deploying-nextjs-portfolio-neon-vercel",
    excerpt:
      "Notes from connecting a Next.js portfolio to Neon PostgreSQL, publishing through GitHub and deploying it with Vercel.",
    content:
      "This portfolio started as a Next.js project on my computer. I wanted it to be more than a static page, so I connected it to Neon PostgreSQL for projects, articles and contact messages, and added a private admin area to manage the content.\n\nGetting it online also meant learning the deployment path: keep local secrets in .env.local, add production variables in Vercel, push the source through GitHub, and point my Name.com domain at the DNS records Vercel provides.\n\nThe process showed me that a working application is more than its components. Configuration, database schema, deployment and domain settings all matter. I am still improving the site and documenting what I learn as I go.",
    published: true,
  },
  {
    id: 2,
    title: "Building DavetGen with Python and aiogram",
    slug: "building-davetgen-python-aiogram",
    excerpt:
      "A build note about developing a Telegram bot with Python and aiogram and taking the project to a hosted environment.",
    content:
      "DavetGen is my Telegram bot project, built with Python and aiogram and deployed on Render. Working on a bot gives me a different way to think about interfaces: instead of a traditional website, the experience is shaped by messages and the steps a person takes through a conversation.\n\nIt has also given me a practical reason to work with Python beyond small exercises. I can make a change, test how the bot responds, find what needs improving and repeat the process.\n\nDavetGen is an ongoing project, not a finished product. I will keep adding to it as I learn more about bot development, deployment and building software around real user needs.",
    published: true,
  },
  {
    id: 1,
    title: "Learning in public: building one project at a time",
    slug: "learning-in-public",
    excerpt:
      "Why I use practical projects to connect Computer Science concepts with working software, and keep notes on what I learn.",
    content:
      "Learning by building helps me see where a Computer Science concept meets a real constraint. While working on DavetGen and this portfolio, I have had to think about more than the code itself: how a person moves through a bot, how a page presents information, where content is stored, and what needs to be configured before deployment.\n\nI keep notes on the problems I run into and the fixes that work, so the next project can start with a little more experience. Some lessons come from a feature that works; others come from a configuration mistake or a deployment that needs another try.\n\nThis site is where those projects and notes live. I will keep adding to it as I build, test and learn.",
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
      FROM projects ORDER BY featured DESC, created_at DESC, id DESC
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
      FROM posts WHERE published = true ORDER BY created_at DESC, id DESC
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
