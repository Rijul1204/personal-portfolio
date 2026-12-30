import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { Snow } from "@/components/Snow";
import { site } from "@/content";
import { author } from "@/person";
import { longDate, readPosts } from "@/posts";

const title = "Blog";
const description = `What ${site.name} learns about software, AI agents and startups, one short text at a time.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/rss.xml" } },
  openGraph: { title, description, url: "/blog", images: ["/images/og/site.jpg"] },
};

/** All posts, the newest first. */
export default function BlogPage() {
  const posts = readPosts("blog");
  return (
    <>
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
      <div className="ground" />
      <Snow />
      <Header page="youtube" />
      <main className="article">
        <h1>{title}</h1>
        <p>{description}</p>
        {posts.map((post) => (
          <section key={post.slug} className="entry">
            <h2><a href={`/blog/${post.slug}`}>{post.title}</a></h2>
            <p className="quiet"><time dateTime={post.date}>{longDate(post.date)}</time></p>
            <p>{post.summary}</p>
          </section>
        ))}
      </main>
    </>
  );
}
