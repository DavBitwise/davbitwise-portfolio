-- DAVBITWISE personal portfolio content cleanup for an EXISTING Neon database.
-- Run once in the Neon SQL Editor after deploying this version.
-- This removes the old project and related article records from the public portfolio data,
-- updates the portfolio project, and refreshes the personal writing entries.
-- It does not modify contact messages, credentials, or admin sessions.

BEGIN;

DELETE FROM projects
WHERE lower(title) LIKE '%davetgen%'
   OR lower(description) LIKE '%davetgen%';

DELETE FROM posts
WHERE lower(title) LIKE '%davetgen%'
   OR lower(slug) LIKE '%davetgen%';

UPDATE projects
SET
  description = 'A personal website and full-stack content workspace built to share my work, writing, and ideas. It includes a responsive Next.js frontend, a private content dashboard, Neon PostgreSQL, and a contact form.',
  stack = ARRAY['Next.js', 'TypeScript', 'Neon PostgreSQL', 'Vercel'],
  live_url = 'https://davbitwise-portfolio.vercel.app',
  github_url = 'https://github.com/davbitwise/davbitwise-portfolio',
  featured = TRUE
WHERE title = 'Davbitwise Portfolio';

INSERT INTO projects (title, description, stack, live_url, github_url, featured)
SELECT
  'Davbitwise Portfolio',
  'A personal website and full-stack content workspace built to share my work, writing, and ideas. It includes a responsive Next.js frontend, a private content dashboard, Neon PostgreSQL, and a contact form.',
  ARRAY['Next.js', 'TypeScript', 'Neon PostgreSQL', 'Vercel'],
  'https://davbitwise-portfolio.vercel.app',
  'https://github.com/davbitwise/davbitwise-portfolio',
  TRUE
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'Davbitwise Portfolio');

UPDATE posts
SET
  excerpt = 'Why I use practical projects to connect Computer Science concepts with working software, and keep notes on what I learn.',
  content = $$Learning by building helps me see where a Computer Science concept meets a real constraint. This portfolio has pushed me to think about more than the code itself: how a page presents information, where content is stored, and what needs to be configured before deployment.

I keep notes on the problems I run into and the fixes that work, so the next project can start with a little more experience. Some lessons come from a feature that works; others come from a configuration mistake or a deployment that needs another try.

This site is where my projects and notes live. I will keep adding to it as I study, build, test, and learn.$$,
  published = TRUE,
  updated_at = NOW()
WHERE slug = 'learning-in-public';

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

COMMIT;
