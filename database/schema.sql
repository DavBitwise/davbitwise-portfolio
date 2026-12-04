-- Davbitwise database schema for Neon PostgreSQL
-- Run this file once in your Neon SQL Editor.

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

-- Optional starter project. Remove or edit this row if you prefer to add it in /admin.
INSERT INTO projects (title, description, stack, featured)
SELECT
  'DavetGen',
  'An evolving Telegram bot project built with Python and aiogram, deployed on Render. A practical playground for bot design, automation and product thinking.',
  ARRAY['Python', 'aiogram', 'Render'],
  TRUE
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'DavetGen');

INSERT INTO projects (title, description, stack, featured)
SELECT
  'Davbitwise Portfolio',
  'This website: a responsive full-stack developer portfolio with a private content dashboard, PostgreSQL-backed projects and writing, and a server-side contact form.',
  ARRAY['Next.js', 'TypeScript', 'Neon', 'Vercel'],
  FALSE
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'Davbitwise Portfolio');


-- Optional starter article. Remove or edit this row if you prefer to publish from /admin.
INSERT INTO posts (title, slug, excerpt, content, published)
SELECT
  'Learning in public: building one project at a time',
  'learning-in-public',
  'A short note on turning Computer Science concepts into practical projects, documenting the process and learning by shipping.',
  $$Computer Science becomes much easier to understand when ideas move beyond notes and into working software.

My approach is to choose a small problem, break it into clear steps, build a first version, test it and improve it. Each project teaches something different: debugging, architecture, user experience, deployment or simply how to ask better questions.

This blog is where I will document those lessons as I keep learning and building.$$,
  TRUE
WHERE NOT EXISTS (SELECT 1 FROM posts WHERE slug = 'learning-in-public');
