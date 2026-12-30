import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export interface Post {
  slug: string;
  title: string;
  summary: string;
  date: string;
  /** The day of the last real change, when there was one. */
  updated?: string;
  image?: string;
  link?: string;
  body: string;
}

export type PostKind = "blog" | "projects";

export const longDate = (date: string) =>
  new Date(date).toLocaleDateString("en-CA", { dateStyle: "long", timeZone: "UTC" });

/** Reads content/blog or content/projects, the newest first. */
export function readPosts(kind: PostKind): Post[] {
  const dir = path.join(process.cwd(), "content", kind);
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: String(data.title),
        summary: String(data.summary),
        date: String(data.publishedAt),
        updated: data.updatedAt && String(data.updatedAt),
        image: data.images?.[0],
        link: data.link,
        body: content,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}
