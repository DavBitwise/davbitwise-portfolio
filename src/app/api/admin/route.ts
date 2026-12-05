import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { z } from "zod";
import { isAdmin } from "@/lib/auth";
import { getSql } from "@/lib/db";

const projectSchema = z.object({
  title: z.string().trim().min(2).max(100),
  description: z.string().trim().min(10).max(1000),
  stack: z.array(z.string().trim().min(1).max(40)).max(12),
  liveUrl: z.string().trim().max(500).optional().or(z.literal("")),
  githubUrl: z.string().trim().max(500).optional().or(z.literal("")),
  featured: z.boolean().default(false),
});
const postSchema = z.object({
  title: z.string().trim().min(3).max(180),
  slug: z.string().trim().regex(/^[a-z0-9-]+$/).min(3).max(180),
  excerpt: z.string().trim().min(10).max(300),
  content: z.string().trim().min(20).max(30000),
  published: z.boolean().default(false),
});

function fail(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function GET(request: NextRequest) {
  if (!(await isAdmin())) return fail("Unauthorized.", 401);
  const sql = getSql();
  if (!sql) return fail("Database is not configured. Add DATABASE_URL and run database/schema.sql.", 503);
  const resource = request.nextUrl.searchParams.get("resource");
  try {
    if (resource === "projects") {
      const items = await sql`SELECT id, title, description, stack, live_url AS "liveUrl", github_url AS "githubUrl", featured, created_at AS "createdAt" FROM projects WHERE lower(title) NOT LIKE '%davetgen%' AND lower(description) NOT LIKE '%davetgen%' ORDER BY created_at DESC`;
      return NextResponse.json({ items });
    }
    if (resource === "posts") {
      const items = await sql`SELECT id, title, slug, excerpt, content, published, created_at AS "createdAt" FROM posts WHERE lower(title) NOT LIKE '%davetgen%' AND lower(slug) NOT LIKE '%davetgen%' AND lower(content) NOT LIKE '%davetgen%' ORDER BY created_at DESC`;
      return NextResponse.json({ items });
    }
    if (resource === "messages") {
      const items = await sql`SELECT id, name, email, subject, message, created_at AS "createdAt" FROM messages ORDER BY created_at DESC LIMIT 200`;
      return NextResponse.json({ items });
    }
    return fail("Unknown resource.");
  } catch {
    return fail("Database query failed. Check that the schema has been applied.", 500);
  }
}

export async function POST(request: NextRequest) {
  if (!(await isAdmin())) return fail("Unauthorized.", 401);
  const sql = getSql();
  if (!sql) return fail("Database is not configured.", 503);
  const resource = request.nextUrl.searchParams.get("resource");
  let body: unknown;
  try { body = await request.json(); } catch { return fail("Invalid JSON body."); }
  try {
    if (resource === "projects") {
      const parsed = projectSchema.safeParse(body);
      if (!parsed.success) return fail(parsed.error.issues[0]?.message || "Invalid project.");
      const p = parsed.data;
      const result = await sql`INSERT INTO projects (title, description, stack, live_url, github_url, featured) VALUES (${p.title}, ${p.description}, ${p.stack}, ${p.liveUrl || null}, ${p.githubUrl || null}, ${p.featured}) RETURNING id`;
      revalidateTag(resource === "projects" ? "public-projects" : "public-posts");
      return NextResponse.json({ ok: true, id: result[0]?.id });
    }
    if (resource === "posts") {
      const parsed = postSchema.safeParse(body);
      if (!parsed.success) return fail(parsed.error.issues[0]?.message || "Invalid article.");
      const p = parsed.data;
      const result = await sql`INSERT INTO posts (title, slug, excerpt, content, published) VALUES (${p.title}, ${p.slug}, ${p.excerpt}, ${p.content}, ${p.published}) RETURNING id`;
      revalidateTag("public-posts");
      return NextResponse.json({ ok: true, id: result[0]?.id });
    }
    return fail("Unknown resource.");
  } catch (error) {
    const message = error instanceof Error && error.message.toLowerCase().includes("unique") ? "That article slug is already in use." : "Could not save item. Check the database and try again.";
    return fail(message, 500);
  }
}

export async function PATCH(request: NextRequest) {
  if (!(await isAdmin())) return fail("Unauthorized.", 401);
  const sql = getSql();
  if (!sql) return fail("Database is not configured.", 503);
  const resource = request.nextUrl.searchParams.get("resource");
  let body: unknown;
  try { body = await request.json(); } catch { return fail("Invalid JSON body."); }
  if (!body || typeof body !== "object" || !("id" in body)) return fail("Missing item ID.");
  const id = Number((body as { id: unknown }).id);
  if (!Number.isInteger(id) || id < 1) return fail("Invalid item ID.");
  try {
    if (resource === "projects") {
      const parsed = projectSchema.safeParse(body);
      if (!parsed.success) return fail(parsed.error.issues[0]?.message || "Invalid project.");
      const p = parsed.data;
      await sql`UPDATE projects SET title = ${p.title}, description = ${p.description}, stack = ${p.stack}, live_url = ${p.liveUrl || null}, github_url = ${p.githubUrl || null}, featured = ${p.featured} WHERE id = ${id}`;
      revalidateTag(resource === "projects" ? "public-projects" : "public-posts");
      return NextResponse.json({ ok: true });
    }
    if (resource === "posts") {
      const parsed = postSchema.safeParse(body);
      if (!parsed.success) return fail(parsed.error.issues[0]?.message || "Invalid article.");
      const p = parsed.data;
      await sql`UPDATE posts SET title = ${p.title}, slug = ${p.slug}, excerpt = ${p.excerpt}, content = ${p.content}, published = ${p.published}, updated_at = NOW() WHERE id = ${id}`;
      revalidateTag("public-posts");
      return NextResponse.json({ ok: true });
    }
    return fail("Unknown resource.");
  } catch (error) {
    const message = error instanceof Error && error.message.toLowerCase().includes("unique") ? "That article slug is already in use." : "Could not update item.";
    return fail(message, 500);
  }
}

export async function DELETE(request: NextRequest) {
  if (!(await isAdmin())) return fail("Unauthorized.", 401);
  const sql = getSql();
  if (!sql) return fail("Database is not configured.", 503);
  const resource = request.nextUrl.searchParams.get("resource");
  const id = Number(request.nextUrl.searchParams.get("id"));
  if (!Number.isInteger(id) || id < 1) return fail("Invalid item ID.");
  try {
    if (resource === "projects") await sql`DELETE FROM projects WHERE id = ${id}`;
    else if (resource === "posts") await sql`DELETE FROM posts WHERE id = ${id}`;
    else if (resource === "messages") await sql`DELETE FROM messages WHERE id = ${id}`;
    else return fail("Unknown resource.");
    if (resource === "projects" || resource === "posts") revalidateTag(resource === "projects" ? "public-projects" : "public-posts");
    return NextResponse.json({ ok: true });
  } catch {
    return fail("Could not delete item.", 500);
  }
}
