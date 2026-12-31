import type { Metadata } from "next";
import Image from "next/image";
import { picture } from "@/components/Article";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/content";
import { author } from "@/person";
import { longDate, readingTime, readPosts } from "@/posts";

const title = "Blog";
const description = "Software, AI agents and startups, one text at a time.";

export const metadata: Metadata = {
  title,
  description: `${description} By ${site.name}.`,
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/rss.xml" } },
  openGraph: { title, description, url: "/blog", images: ["/images/og/site.jpg"] },
};

/** All posts, the newest first. */
export default function BlogPage() {
  const posts = readPosts("blog");
  return (
    <main className="read">
      <JsonLd
        data={{
          "@type": "Blog",
          "@id": `${site.url}/blog`,
          name: `${site.name}: ${title}`,
          description,
          author,
          blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${site.url}/blog/${p.slug}`, datePublished: p.date })),
        }}
      />
      <header className="hero">
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      <ul className="all">
        {posts.map((post) => (
          <li key={post.slug}>
            <a href={`/blog/${post.slug}`}>
              <Image src={picture("blog", post)} alt="" width={1200} height={675} sizes="(max-width: 700px) 100vw, 700px" />
              <h2>{post.title}</h2>
            </a>
            <p className="when">{longDate(post.date)}, {readingTime(post.body)} min read</p>
            <p>{post.summary}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
