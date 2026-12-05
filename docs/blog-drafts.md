# Three optional writing drafts

These are starting points based on the portfolio's actual implementation and the deployment steps discussed. Review them in your own words before publishing. Nothing in this file is automatically published; add any approved article through your existing admin dashboard.

## 1. Why my local Git repository could not push to GitHub

**Suggested slug:** fixing-my-first-git-push

**Excerpt:** What an existing GitHub repository taught me about branch history, uncommitted changes and private commit email addresses.

When I started working on my portfolio, I uploaded the source files through GitHub's website. Later, I wanted to update the same repository directly from VS Code. That meant I needed to connect my local project to the GitHub history, rather than start an unrelated history and overwrite it.

I also encountered GitHub's private-email restriction. The fix was to configure the GitHub-provided noreply address for this repository and amend the rejected local commit. Setting a new Git email alone does not change the author address already recorded in a commit.

Another push was rejected because the remote branch had changes I did not have locally. I learned to inspect the repository with `git status`, fetch the remote history, and save or commit my local work before pulling. A rejected push is a useful warning, not a reason to force-push.

For future updates, my checklist is simple: inspect the changed files, keep credentials out of Git, commit a focused change, synchronize with the remote branch, and push. Then check the Vercel deployment rather than assuming the live site has already changed.

## 2. What a responsive navigation menu needs to handle

**Suggested slug:** building-a-responsive-navigation

**Excerpt:** A mobile menu is more than a hamburger icon; layout, focus and transitions matter too.

A desktop navigation bar has plenty of room, but the same links can take up too much space on a phone. For this portfolio, the mobile menu uses a compact floating panel rather than a full-screen overlay. The menu should open without pushing the rest of the page down, and its button should make the open or closed state clear.

I wanted the interface to feel consistent across narrow screens and desktops. That means checking the menu at its breakpoint, testing links, closing with Escape, and resizing the browser while it is open. A menu that appears correct in one screenshot may still behave poorly during these interactions.

Another improvement was removing redundant hero shortcuts on mobile while keeping them available on larger screens. Navigation does not need to appear twice in the same small viewport.

The takeaway is to test behaviour as well as appearance. Browser viewport simulation is a useful first check, but physical-device and touch testing still matter before calling a responsive interface finished.

## 3. Connecting a personal portfolio to PostgreSQL

**Suggested slug:** connecting-portfolio-to-postgresql

**Excerpt:** How the portfolio separates projects, articles and contact messages into three database tables.

I wanted my portfolio to be more than a static collection of pages. Its content needs to change without editing the source code every time. This is why the project uses PostgreSQL through Neon, alongside a private content dashboard.

The database has three main tables: projects, posts and messages. Projects store their descriptions, technology stacks and links. Posts have a unique slug and a published flag, so public readers only see published writing. Messages store submissions from the contact form. Keeping these concerns in separate tables makes the data easier to understand.

Setting up the tables was only part of the process. The website also needed the correct database connection string in its environment configuration. The admin dashboard can render successfully even if its database API requests fail, so checking the requests and database connection is important.

Local configuration belongs in a private environment file. Production credentials belong in the hosting platform's environment settings, not the public repository. The database schema can be committed, but the connection password should not be.

This experience helped me understand the difference between a website that looks complete and an application whose frontend, server routes and database actually work together.
