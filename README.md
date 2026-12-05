# DAVBITWISE — Full-stack portfolio

A premium dark developer portfolio for **davbitwise.dev**, built with Next.js App Router, TypeScript, PostgreSQL (Neon), secure admin sessions and an optional Resend email notification integration.

## What's included

- Responsive portfolio homepage, About, Skills, Projects, Writing and Contact sections
- Projects page and blog/article routes
- Contact form with server-side validation, honeypot and lightweight rate limiting
- Basic per-instance throttling on the admin login endpoint
- PostgreSQL contact inbox
- Optional email notifications through Resend
- Password-protected admin dashboard at `/admin/login`
- Admin CRUD for projects and articles; inbox view for contact submissions
- Starter database schema and seed projects/articles
- Existing-database content update script at `database/portfolio-content-update.sql`
- Vercel deployment and custom-domain instructions

## 1. Run locally

Use Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The public portfolio can render with local starter content before you connect a database. The admin dashboard and contact inbox require the database setup below.

## 2. Create the database

1. Create a free PostgreSQL database at [Neon](https://neon.tech/).
2. Copy its connection string.
3. Open the Neon SQL Editor.
4. Paste and run `database/schema.sql`.
5. Put the connection string in `.env.local` as `DATABASE_URL`.

The schema creates `projects`, `posts` and `messages`, then adds the starter DavetGen and portfolio entries plus three build-note articles if they do not already exist.

## 3. Configure the admin login

Generate a strong random secret. For example, on macOS/Linux:

```bash
openssl rand -base64 48
```

Set these values in `.env.local`:

```env
ADMIN_PASSWORD="use-a-long-unique-password"
SESSION_SECRET="paste-your-random-secret-here"
```

`SESSION_SECRET` must be at least 32 characters. Keep both values private. Never commit `.env.local` to GitHub.

Visit `/admin/login` to sign in. The dashboard lets you create, edit and delete projects and articles, and read contact form messages.

## 4. Optional email notifications

The contact form always saves messages to PostgreSQL when `DATABASE_URL` is configured. To also receive email notifications:

1. Create a [Resend](https://resend.com/) account.
2. Verify a sender domain/address with Resend.
3. Add the following values to `.env.local`:

```env
RESEND_API_KEY="re_..."
RESEND_FROM_EMAIL="Davbitwise <hello@your-verified-domain.com>"
CONTACT_TO_EMAIL="your-real-inbox@example.com"
```

Use a sender address verified by Resend. The domain registration at Name.com does not automatically create an email mailbox.

## 5. Personalize the website before launch

Edit `src/lib/site.ts`:

- Add your real GitHub, LinkedIn and Telegram URLs (the social icons appear once a URL is configured).
- Add your email if you want to show a direct email address.
- Review the wording in the homepage and skills section so it accurately reflects your experience.

Add only projects you have actually built. Add exact public repository and demo URLs in the admin dashboard when they are ready to share. DavetGen currently has no public source/demo URL configured in this starter content; add its exact public Telegram or repository URL when you have it.

## 6. Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/) and choose **Add New → Project**.
3. Import the GitHub repository. Vercel should detect Next.js automatically.
4. Add the environment variables from `.env.local` in **Project → Settings → Environment Variables**. Add them to Production (and Preview/Development if you want those environments connected too).
5. Deploy. After changing environment variables, redeploy so the new values are applied.

No custom build command is required; the standard Next.js build is `next build`.

## 7. Connect `davbitwise.dev` from Name.com

1. In Vercel, open your project and go to **Settings → Domains**.
2. Add `davbitwise.dev`. You can also add `www.davbitwise.dev` and choose the redirect behavior you prefer.
3. Vercel will show the DNS records required for your project. Keep that Vercel screen open.
4. Sign in to Name.com, open the domain's DNS records, and add or update the exact records Vercel displays.
5. Remove conflicting old records only when you are sure they are not used by another service (for example, existing email records).
6. Return to Vercel and wait for the domain verification/SSL status to become active.

DNS values can differ by project and may change, so use the records shown in your Vercel domain settings rather than copying an old A/CNAME value from a tutorial.

## Important production notes

- The contact form and admin login rate limiters are intentionally lightweight and per server instance. For a high-traffic public site, use a shared rate-limit store such as Upstash Redis.
- Keep `DATABASE_URL`, `ADMIN_PASSWORD`, `SESSION_SECRET` and `RESEND_API_KEY` server-side. Do not prefix them with `NEXT_PUBLIC_`.
- Use a unique admin password. The dashboard uses one site-owner password, not a multi-user account system.
- Back up your Neon database periodically.
- Review the starter text and placeholder social links before announcing the site.

## Main routes

| Route | Purpose |
|---|---|
| `/` | Portfolio homepage |
| `/projects` | All projects |
| `/blog` | Published articles |
| `/blog/[slug]` | Article detail |
| `/admin/login` | Admin sign-in |
| `/admin` | Protected content dashboard |
| `/api/contact` | Contact form endpoint |

## Tech stack

Next.js App Router · React · TypeScript · Custom CSS · Neon PostgreSQL · Zod · JOSE · Resend · Vercel
DAVBITWISE - Personal Developer Portfolio


## 8. Apply the updated portfolio content to an existing Neon database

If you already ran the original `database/schema.sql`, do **not** rerun it just to update the portfolio text. Instead:

1. Open your Neon project and select the database used by this website.
2. Open **SQL Editor**.
3. Open `database/portfolio-content-update.sql` from this project and copy its contents.
4. Paste the SQL into Neon and run it once.
5. Refresh the public site and the admin dashboard.

This migration updates the two starter project descriptions, adds the verified portfolio repository/live links, refreshes the existing learning-in-public article and inserts two additional build notes. It does not modify your login credentials or contact messages.

The DavetGen card intentionally has no public link until you provide its exact public bot or repository URL. Do not invent a URL just to fill the card.
