-- DAVBITWISE portfolio schema for Neon PostgreSQL.
-- Run once in the Neon SQL Editor on a new database.

CREATE TABLE IF NOT EXISTS projects (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  stack TEXT[] NOT NULL DEFAULT '{}',
  live_url TEXT,
  github_url TEXT,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS posts (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS messages (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS projects_created_at_idx ON projects (created_at DESC);
CREATE INDEX IF NOT EXISTS posts_published_created_at_idx ON posts (published, created_at DESC);
CREATE INDEX IF NOT EXISTS messages_created_at_idx ON messages (created_at DESC);

-- Personal portfolio project.
INSERT INTO projects (title, description, stack, live_url, github_url, featured)
SELECT
  'Davbitwise Portfolio',
  'A personal website and full-stack content workspace built to share my work, writing, and ideas. It includes a responsive Next.js frontend, a private content dashboard, Neon PostgreSQL, and a contact form.',
  ARRAY['Next.js', 'TypeScript', 'Neon PostgreSQL', 'Vercel'],
  'https://davbitwise-portfolio.vercel.app',
  'https://github.com/davbitwise/davbitwise-portfolio',
  TRUE
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'Davbitwise Portfolio');

INSERT INTO posts (title, slug, excerpt, content, published)
SELECT
  'Learning in public: building one project at a time',
  'learning-in-public',
  'Why I use practical projects to connect Computer Science concepts with working software, and keep notes on what I learn.',
  $$Learning by building helps me see where a Computer Science concept meets a real constraint. This portfolio has pushed me to think about more than the code itself: how a page presents information, where content is stored, and what needs to be configured before deployment.

I keep notes on the problems I run into and the fixes that work, so the next project can start with a little more experience. Some lessons come from a feature that works; others come from a configuration mistake or a deployment that needs another try.

This site is where my projects and notes live. I will keep adding to it as I study, build, test, and learn.$$,
  TRUE
WHERE NOT EXISTS (SELECT 1 FROM posts WHERE slug = 'learning-in-public');

INSERT INTO posts (title, slug, excerpt, content, published)
SELECT
  'Deploying a Next.js portfolio with Neon and Vercel',
  'deploying-nextjs-portfolio-neon-vercel',
  'Notes from connecting a Next.js portfolio to Neon PostgreSQL, publishing through GitHub, and deploying it with Vercel.',
  $$This portfolio started as a Next.js project on my computer. I wanted it to be more than a static page, so I connected it to Neon PostgreSQL for projects, articles, and contact messages, and added a private admin area to manage the content.

Getting it online also meant learning the deployment path: keeping local secrets in .env.local, adding production variables in Vercel, pushing the source through GitHub, and pointing my Name.com domain at the DNS records Vercel provides.

The process showed me that a working application is more than its components. Configuration, database schema, deployment, and domain settings all matter. I am still improving the site and documenting what I learn as I go.$$,
  TRUE
WHERE NOT EXISTS (SELECT 1 FROM posts WHERE slug = 'deploying-nextjs-portfolio-neon-vercel');
