import { site } from "@/content";
import { readPosts } from "@/posts";

export const dynamic = "force-static";

const safe = (text: string) => text.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c]!);

export function GET() {
  const items = readPosts("blog").map((p) => {
    const url = `${site.url}/blog/${p.slug}`;
    return `<item><title>${safe(p.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${safe(p.summary)}</description></item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${safe(site.name)}</title><link>${site.url}</link><description>${safe(site.description)}</description>${items.join("")}</channel></rss>`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
