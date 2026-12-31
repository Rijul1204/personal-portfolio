"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { site } from "@/content";
import { menu } from "@/menu";
import { Snow } from "./Snow";

/** On a screen as wide as this the open side covers no text. */
const ROOMY = 1340;

/** The side of the blog on a laptop. It leaves while the reader moves down, and comes back with a move up or with the mouse at the edge. */
export function BlogSide({ posts }: { posts: { slug: string; title: string; date: string }[] }) {
  const ref = useRef<HTMLElement>(null);
  const path = usePathname();

  useEffect(() => {
    const side = ref.current!;
    const shut = (on: boolean) => side.toggleAttribute("data-shut", on);
    shut(innerWidth < ROOMY);
    let last = scrollY;
    const move = () => {
      const by = scrollY - last;
      if (Math.abs(by) < 8) return;
      last = scrollY;
      if (by > 0 && scrollY > 120) shut(true);
      else if (by < 0 && innerWidth >= ROOMY) shut(false);
    };
    addEventListener("scroll", move, { passive: true });
    return () => removeEventListener("scroll", move);
  }, []);

  return (
    <aside className="side" ref={ref}>
      <button type="button" className="tab" aria-label="Open the menu" onClick={() => ref.current!.removeAttribute("data-shut")}><i /><i /><i /></button>
      <Snow flakes={26} />
      <div>
        <a className="name" href="/">{site.name}</a>
        <nav aria-label="Main">
          <a href="/">Home</a>
          {menu.map(({ id, label }) => <a key={id} href={id === "blog" ? "/blog" : `/#${id}`} aria-current={id === "blog" ? "true" : undefined}>{label}</a>)}
        </nav>
        <h2>Posts</h2>
        <ul>
          {posts.map(({ slug, title, date }) => (
            <li key={slug}>
              <a href={`/blog/${slug}`} aria-current={path === `/blog/${slug}` ? "page" : undefined}><b>{title}</b>{date}</a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
