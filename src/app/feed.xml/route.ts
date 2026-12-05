import { getPosts } from "@/lib/content";
import { siteConfig } from "@/lib/site";

function escapeXml(value: string) {
  const entities: Record<string, string> = {
    "<": "&lt;",
    ">": "&gt;",
    "&": "&amp;",
    "'": "&apos;",
    '"': "&quot;",
  };
  return value.replace(/[<>&'"]/g, (character) => entities[character] ?? character);
}

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url;

export async function GET() {
  const posts = await getPosts();
  const items = posts.map((post) => `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${baseUrl}/blog/${encodeURIComponent(post.slug)}</link>
      <guid>${baseUrl}/blog/${encodeURIComponent(post.slug)}</guid>
      <description>${escapeXml(post.excerpt)}</description>
      ${post.createdAt ? `<pubDate>${new Date(post.createdAt).toUTCString()}</pubDate>` : ""}
    </item>`).join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <rss version="2.0"><channel>
    <title>${escapeXml(siteConfig.name)} — Writing</title>
    <link>${baseUrl}</link>
    <description>Notes, ideas, and lessons from Dawit Dereje.</description>
    <language>en</language>${items}
  </channel></rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
