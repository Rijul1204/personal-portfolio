"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content";

export interface MenuItem {
  id: string;
  label: string;
}

/** The menu of the home page. It marks the chapter that is on the screen. */
export function Header({ items }: { items: MenuItem[] }) {
  const [here, setHere] = useState("");
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const find = () => {
      const y = scrollY + innerHeight * 0.6;
      const passed = items.filter(({ id }) => (document.getElementById(id)?.offsetTop ?? Infinity) <= y);
      setHere(passed.at(-1)?.id ?? "");
    };
    find();
    addEventListener("scroll", find, { passive: true });
    // A link from another page, for example /#blog, must show the text of the chapter and not only its start.
    const id = location.hash.slice(1);
    if (items.some((item) => item.id === id)) requestAnimationFrame(() => goTo(id));
    return () => removeEventListener("scroll", find);
  }, [items]);

  useEffect(() => {
    const link = nav.current?.querySelector<HTMLElement>("[aria-current]");
    if (link && nav.current) nav.current.scrollTo({ left: link.offsetLeft - 90 });
  }, [here]);

  return (
    <header className="top">
      <Link href="/" onClick={() => scrollTo({ top: 0 })}>{site.name}</Link>
      <nav aria-label="Main" ref={nav}>
        {items.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={here === id ? "true" : undefined}
            onClick={(e) => {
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
  const phone = innerWidth <= 800;
  const fits = text.offsetHeight < innerHeight - 150;
  scrollTo({ top: phone ? chapter.offsetTop : fits ? top - (innerHeight - text.offsetHeight) / 2 : top - 90 });
  text.focus({ preventScroll: true });
}
