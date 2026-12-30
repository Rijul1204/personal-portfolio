import { ImageResponse } from "next/og";
import { site } from "@/content";
import { readPosts } from "@/posts";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Title of the post";
export const generateStaticParams = () => readPosts("blog").map(({ slug }) => ({ slug }));

/** The picture that LinkedIn, Slack and others show for a shared post. */
export default async function PostImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = readPosts("blog").find((post) => post.slug === slug)?.title ?? site.name;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
          padding: 80, color: "#fff", background: "radial-gradient(circle at 75% 35%, #0b86b8, #042a52 70%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, color: "#ffe9b0" }}>{site.name}</div>
        <div style={{ display: "flex", fontSize: title.length > 60 ? 64 : 84, fontWeight: 700, lineHeight: 1.12 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 28, color: "#8ff5dc" }}>{new URL(site.url).host}/blog</div>
      </div>
    ),
    size,
  );
}
