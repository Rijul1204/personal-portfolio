"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { site } from "@/content";
import { menu } from "@/menu";
import { ReadingSlider } from "./ReadingSlider";
import { Snow } from "./Snow";

/** On a screen as wide as this the open side covers no text. */
const ROOMY = 1340;

/** The side of the blog on a tablet and a laptop. It leaves when the reader moves down, and comes back only with its button. */
export function BlogSide({ posts }: { posts: { slug: string; title: string; date: string }[] }) {
  const ref = useRef<HTMLElement>(null);
  const path = usePathname();

  useEffect(() => {
    const side = ref.current!;
    side.toggleAttribute("data-shut", innerWidth < ROOMY);
    let last = scrollY;
    const move = () => {
      const by = scrollY - last;
      if (Math.abs(by) < 8) return;
      last = scrollY;
      // The side stays as it is while a hand holds the slider.
      if (by > 0 && scrollY > 120 && !document.querySelector(".slider[data-held]")) side.setAttribute("data-shut", "");
    };
    addEventListener("scroll", move, { passive: true });
    return () => removeEventListener("scroll", move);
  }, []);

  return (
    <>
      <aside className="side" ref={ref}>
        <button type="button" className="tab" aria-label="Open or close the menu" onClick={() => ref.current!.toggleAttribute("data-shut")}><i /><i /><i /></button>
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
      {path !== "/blog" && <ReadingSlider key={path} />}
    </>
  );
}
