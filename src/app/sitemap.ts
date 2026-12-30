import type { MetadataRoute } from "next";
import { site } from "@/content";
import { readPosts } from "@/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/` },
    { url: `${site.url}/blog` },
    ...readPosts("blog").map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.updated ?? p.date })),
    ...readPosts("projects").map((p) => ({ url: `${site.url}/work/${p.slug}`, lastModified: p.date })),
  ];
}
