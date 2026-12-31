import { BlogSide } from "@/components/BlogSide";
import { Header } from "@/components/Header";
import { longDate, readPosts } from "@/posts";

/** The blog: a blue side with the menu and the posts, and warm paper to read on. */
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header page="blog" />
      <BlogSide posts={readPosts("blog").map(({ slug, title, date }) => ({ slug, title, date: longDate(date) }))} />
      {children}
    </>
  );
}
