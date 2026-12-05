import { getPosts } from "@/lib/content";
import { siteConfig } from "@/lib/site";

// XML 1.0 disallows control characters and unpaired surrogate code units.
function escapeXml(value: string) {
  const entities: Record<string, string> = { "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" };
  const clean = Array.from(value).filter((char) => {
    const cp = char.codePointAt(0)!;
    return cp === 9 || cp === 10 || cp === 13 || (cp >= 32 && cp <= 0xd7ff) || (cp >= 0xe000 && cp <= 0xfffd) || (cp >= 0x10000 && cp <= 0x10ffff);
  }).join("");
  return clean.replace(/[<>&'\"]/g, (character) => entities[character] ?? character);
}

function rssDate(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toUTCString();
}

// Use the canonical public domain, even when accessed through a preview deployment.
const baseUrl = siteConfig.url.replace(/\/+$/, "");

export async function GET() {
  const posts = (await getPosts()).filter(post => post.published);
  const items = posts.map(post => {
    const url = escapeXml(`${baseUrl}/blog/${encodeURIComponent(post.slug)}`);
    const date = rssDate(post.createdAt);
    return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(post.excerpt)}</description>
      ${date ? `<pubDate>${date}</pubDate>` : ""}
    </item>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.name)} — Writing</title>
    <link>${escapeXml(baseUrl)}/blog</link>
    <atom:link href="${escapeXml(baseUrl)}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Notes, ideas, and lessons from Dawit.</description>
    <language>en</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}
