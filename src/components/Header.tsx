"use client";

import { useEffect, useRef, useState } from "react";
import { menu as items } from "@/menu";
import { addLens } from "./lens";

/** The menu, the same on each page and screen. On the home page it marks the part on the screen, on another page the part in `page`. */
export function Header({ page }: { page?: string }) {
  const [here, setHere] = useState(page ?? "home");
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (page) return;
    const find = () => {
      const y = scrollY + innerHeight * 0.6;
      const passed = items.filter(({ id }) => (document.getElementById(id)?.offsetTop ?? Infinity) <= y);
      setHere(passed.at(-1)?.id ?? "home");
    };
    find();
    addEventListener("scroll", find, { passive: true });
    // A link from another page, for example /#blog, must show the text of the chapter and not only its start.
    const id = location.hash.slice(1);
    if (items.some((item) => item.id === id)) requestAnimationFrame(() => goTo(id));
    return () => removeEventListener("scroll", find);
  }, [page]);

  useEffect(() => addLens(nav.current!), []);

  return (
    <header className="top">
      <nav aria-label="Main" className="glass" data-snow ref={nav}>
        <a
          href="/"
          aria-label="Home"
          aria-current={here === "home" ? "true" : undefined}
          onClick={(e) => {
            if (page) return;
            e.preventDefault();
            history.replaceState(null, "", "/");
            scrollTo({ top: 0 });
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v8a1.5 1.5 0 0 1-1.5 1.5H15V15H9v5.5H5.5A1.5 1.5 0 0 1 4 19z" /></svg>
        </a>
        {items.map(({ id, label }) => (
          <a
            key={id}
            href={`/#${id}`}
            aria-current={here === id ? "true" : undefined}
            onClick={(e) => {
              if (page) return;
              e.preventDefault();
              history.replaceState(null, "", `#${id}`);
              goTo(id);
            }}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function goTo(id: string) {
  const chapter = document.getElementById(id);
  const text = chapter?.firstElementChild as HTMLElement | null;
  if (!chapter || !text) return;
  const top = text.getBoundingClientRect().top + scrollY;
  const phone = innerWidth <= 900;
  const fits = text.offsetHeight < innerHeight - 150;
  scrollTo({ top: phone ? chapter.offsetTop : fits ? top - (innerHeight - text.offsetHeight) / 2 : top - 90 });
  text.focus({ preventScroll: true });
}
