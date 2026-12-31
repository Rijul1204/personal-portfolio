import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { site } from "@/content";
import { author } from "@/person";
import { longDate, readingTime, type Post, type PostKind, readPosts } from "@/posts";
import { Header } from "./Header";
import { JsonLd } from "./JsonLd";
import { postParts } from "./PostParts";
import { Snow } from "./Snow";
import { Talk } from "./Talk";

export type SlugParams = { params: Promise<{ slug: string }> };

const WHERE = {
  blog: { path: "/blog", back: "/blog", label: "Blog" },
  projects: { path: "/work", back: "/#initiatives", label: "Initiatives" },
};

const find = (kind: PostKind, slug: string) => readPosts(kind).find((post) => post.slug === slug);

/** The picture of a post for shared links and for the cards. A blog post without one gets a picture with its title: blog/[slug]/opengraph-image.tsx. */
export const picture = (kind: PostKind, post: Post) =>
  post.share ?? post.image ?? (kind === "blog" ? `/blog/${post.slug}/opengraph-image` : "/images/og/site.jpg");

export async function articleMetadata(kind: PostKind, { params }: SlugParams): Promise<Metadata> {
  const { slug } = await params;
  const post = find(kind, slug);
  if (!post) return {};
  const url = `${WHERE[kind].path}/${slug}`;
  const images = [picture(kind, post)];
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", title: post.title, description: post.summary, url, images, publishedTime: post.date, modifiedTime: post.updated, authors: [site.url], section: post.category, tags: post.tags },
    twitter: { card: "summary_large_image", creator: "@rijul1204", title: post.title, description: post.summary, images },
  };
}

/** The facts of a post or a project for search engines. */
function Facts({ kind, post }: { kind: PostKind; post: Post }) {
  return (
    <JsonLd
      data={{
        "@type": kind === "blog" ? "BlogPosting" : "Article",
        headline: post.title,
        description: post.summary,
        image: `${site.url}${picture(kind, post)}`,
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        author,
        articleSection: post.category,
        keywords: post.tags,
        mainEntityOfPage: `${site.url}${WHERE[kind].path}/${post.slug}`,
      }}
    />
  );
}

/** One blog post: paper, pictures, like and comments. */
export async function BlogPost({ params }: SlugParams) {
  const post = find("blog", (await params).slug);
  if (!post) notFound();
  return (
    <main className="read">
      <Facts kind="blog" post={post} />
      <header className="hero">
        <a href={WHERE.blog.back}>{WHERE.blog.label}</a>
        <h1>{post.title}</h1>
        <p><time dateTime={post.date}>{longDate(post.date)}</time>, <span>{readingTime(post.body)} min read</span></p>
      </header>
      <article className="paper"><MDXRemote source={post.body} components={postParts} /></article>
      <Talk slug={post.slug} />
    </main>
  );
}

/** One project on its own page. */
export async function ProjectPage({ params }: SlugParams) {
  const post = find("projects", (await params).slug);
  if (!post) notFound();
  return (
    <>
      <Facts kind="projects" post={post} />
      <div className="ground" />
      <Snow />
      <Header page="initiatives" />
      <main className="article">
        <a href={WHERE.projects.back}>{WHERE.projects.label}</a>
        <h1>{post.title}</h1>
        <p className="quiet"><a href="/" rel="author">{site.name}</a>, <time dateTime={post.date}>{longDate(post.date)}</time></p>
        {post.image && <Image src={post.image} alt="" width={1200} height={675} priority />}
        <article><MDXRemote source={post.body} /></article>
        {post.link && <p className="buttons"><a href={post.link}>Visit the site</a></p>}
      </main>
    </>
  );
}
