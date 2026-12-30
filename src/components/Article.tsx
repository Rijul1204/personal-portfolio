import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { type PostKind, readPosts } from "@/posts";

export type SlugParams = { params: Promise<{ slug: string }> };

const WHERE = {
  blog: { path: "/blog", back: "/#blog", label: "Blog" },
  projects: { path: "/work", back: "/#projects", label: "Projects" },
};

const find = (kind: PostKind, slug: string) => readPosts(kind).find((post) => post.slug === slug);

export async function articleMetadata(kind: PostKind, { params }: SlugParams): Promise<Metadata> {
  const { slug } = await params;
  const post = find(kind, slug);
  if (!post) return {};
  const url = `${WHERE[kind].path}/${slug}`;
  const images = [post.image ?? "/images/og/site.jpg"];
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", title: post.title, description: post.summary, url, images, publishedTime: post.date },
    twitter: { card: "summary_large_image", title: post.title, description: post.summary, images },
  };
}

/** One blog post or one project on its own page. */
export async function Article({ kind, params }: SlugParams & { kind: PostKind }) {
  const post = find(kind, (await params).slug);
  if (!post) notFound();
  const date = new Date(post.date).toLocaleDateString("en-CA", { dateStyle: "long", timeZone: "UTC" });
  return (
    <>
      <div className="ground" />
      <main className="article">
        <a href={WHERE[kind].back}>Back to {WHERE[kind].label}</a>
        <h1>{post.title}</h1>
        <p className="quiet"><time dateTime={post.date}>{date}</time></p>
        {post.image && <Image src={post.image} alt="" width={1200} height={675} priority />}
        <article><MDXRemote source={post.body} /></article>
        {post.link && <p className="buttons"><a href={post.link}>Visit the site</a></p>}
      </main>
    </>
  );
}
