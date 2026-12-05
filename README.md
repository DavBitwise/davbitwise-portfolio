# DAVBITWISE — Full-stack portfolio

A personal portfolio for **davbitwise.dev**, built with Next.js App Router, TypeScript, PostgreSQL (Neon), secure admin sessions and an optional Resend email notification integration.





<<<<<<< Updated upstream
=======
## 8. Apply the updated portfolio content to an existing Neon database

If you already ran the original `database/schema.sql`, do **not** rerun it just to update the portfolio text. Instead:

1. Open your Neon project and select the database used by this website.
2. Open **SQL Editor**.
3. Open `database/portfolio-content-update.sql` from this project and copy its contents.
4. Paste the SQL into Neon and run it once.
5. Refresh the public site and the admin dashboard.

This migration removes the old project and article records that are no longer part of the personal portfolio, updates the Davbitwise Portfolio entry, and refreshes the personal writing entries. It does not modify your login credentials or contact messages.


## Responsive navigation and performance update

- Mobile/tablet navigation uses an accessible native full-screen dialog (up to 980px), with Escape/close button, focus restoration, scroll locking and automatic closure on desktop resize. Desktop navigation remains visible above 980px.
- Consolidated conflicting navigation styles; improved narrow-screen wrapping and contact form sizing, limited repeating motion, and removed expensive header backdrop blur and scroll-state rendering.
- Public project and published article reads use a 60-second Next.js data cache. Admin writes invalidate the corresponding public cache tags; private dashboard data and messages are not cached. Direct SQL changes may take roughly a minute or longer to appear while revalidation runs.
- No schema changes or new dependencies. Preserve your existing `.env.local` and Vercel environment variables. Do not run SQL migrations just for this update.
- Validation: TypeScript typecheck and CSS parsing passed. Chromium component harness (mocked Next.js routing and database, actual public components/CSS) passed 11 viewport sizes on the homepage and 3 widths each on projects, blog and article pages; menu opening/closing, Escape, focus, contact anchor and desktop resize passed. This is not a full production test. Production build could not start because the uploaded dependencies contained Windows SWC binaries and the Linux compiler download was blocked. Run `npm.cmd run build` on Windows, with existing local credentials, before pushing. Real-device Safari and live Neon/Vercel performance have not been measured.
>>>>>>> Stashed changes
