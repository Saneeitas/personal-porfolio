import { newsletter, site } from "@/content/site";
import { getPosts } from "@/lib/content";

export const dynamic = "force-static";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const items = getPosts()
    .map(
      (p) => `
    <item>
      <title>${escape(p.metadata.title)}</title>
      <link>${site.url}/blog/${p.slug}</link>
      <guid>${site.url}/blog/${p.slug}</guid>
      <description>${escape(p.metadata.summary)}</description>
      <pubDate>${new Date(p.metadata.publishedAt).toUTCString()}</pubDate>
    </item>`,
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escape(newsletter.name)} by ${escape(site.name)}</title>
    <link>${site.url}/blog</link>
    <description>${escape(newsletter.description)}</description>
    <language>en</language>${items}
  </channel>
</rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
