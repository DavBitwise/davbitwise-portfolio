import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { getSql } from "@/lib/db";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  subject: z.string().trim().max(140).optional().or(z.literal("")),
  message: z.string().trim().min(10).max(5000),
  website: z.string().max(300).optional(),
});

// Lightweight per-instance rate limit. For high-traffic production sites, replace this with a shared store such as Upstash Redis.
const attempts = new Map<string, { count: number; resetAt: number }>();
function isRateLimited(ip: string) {
  const now = Date.now();
  const current = attempts.get(ip);
  if (!current || current.resetAt < now) {
    attempts.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return false;
  }
  current.count += 1;
  return current.count > 5;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] || char);
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) return NextResponse.json({ error: "Too many messages. Please try again in a little while." }, { status: 429 });

  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || "Please check the form." }, { status: 400 });
  const data = parsed.data;

  // A filled honeypot is treated as a successful submission to avoid teaching bots the filter.
  if (data.website) return NextResponse.json({ ok: true });

  const sql = getSql();
  const canSendEmail = Boolean(process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL && process.env.CONTACT_TO_EMAIL);
  if (!sql && !canSendEmail) return NextResponse.json({ error: "The contact form is not configured yet. Please try again later." }, { status: 503 });

  try {
    if (sql) {
      await sql`INSERT INTO messages (name, email, subject, message) VALUES (${data.name}, ${data.email}, ${data.subject || null}, ${data.message})`;
    }
    if (canSendEmail) {
      const resend = new Resend(process.env.RESEND_API_KEY!);
      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL!,
        to: process.env.CONTACT_TO_EMAIL!,
        replyTo: data.email,
        subject: data.subject ? `Davbitwise contact: ${data.subject}` : `New message from ${data.name}`,
        html: `<h2>New message from your portfolio</h2><p><strong>Name:</strong> ${escapeHtml(data.name)}</p><p><strong>Email:</strong> ${escapeHtml(data.email)}</p><p><strong>Subject:</strong> ${escapeHtml(data.subject || "Not provided")}</p><p><strong>Message:</strong></p><p>${escapeHtml(data.message).replace(/\n/g, "<br>")}</p>`,
      });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Your message could not be saved. Please try again later." }, { status: 500 });
  }
}
