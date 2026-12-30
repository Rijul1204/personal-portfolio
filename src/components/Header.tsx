"use client";

import { useEffect, useRef, useState } from "react";
import { addLens } from "./lens";

export interface MenuItem {
  id: string;
  label: string;
  /** The word on a phone, where one item stands for several chapters. `null`: not in the phone menu. */
  phone?: string | null;
}

/** The same width as in globals.css. */
const PHONE = "(max-width: 800px)";

/** The menu of the home page. It marks the chapter that is on the screen. */
export function Header({ items }: { items: MenuItem[] }) {
  const [here, setHere] = useState("home");
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const find = () => {
      const y = scrollY + innerHeight * 0.6;
      const shown = matchMedia(PHONE).matches ? items.filter(({ phone }) => phone !== null) : items;
      const passed = shown.filter(({ id }) => (document.getElementById(id)?.offsetTop ?? Infinity) <= y);
      setHere(passed.at(-1)?.id ?? "home");
    };
    find();
    addEventListener("scroll", find, { passive: true });
    addEventListener("resize", find);
    // A link from another page, for example /#blog, must show the text of the chapter and not only its start.
    const id = location.hash.slice(1);
    if (items.some((item) => item.id === id)) requestAnimationFrame(() => goTo(id));
    return () => {
      removeEventListener("scroll", find);
      removeEventListener("resize", find);
    };
  }, [items]);

  useEffect(() => addLens(nav.current!), []);

  return (
    <header className="top">
      <nav aria-label="Main" className="glass" data-snow ref={nav}>
        <a
          href="/"
          aria-label="Home"
          aria-current={here === "home" ? "true" : undefined}
          onClick={(e) => {
            e.preventDefault();
            history.replaceState(null, "", "/");
            scrollTo({ top: 0 });
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v8a1.5 1.5 0 0 1-1.5 1.5H15V15H9v5.5H5.5A1.5 1.5 0 0 1 4 19z" /></svg>
        </a>
        {items.map(({ id, label, phone }) => (
          <a
            key={id}
            href={`#${id}`}
            className={phone === null ? "wide" : undefined}
            aria-current={here === id ? "true" : undefined}
            onClick={(e) => {
              e.preventDefault();
              history.replaceState(null, "", `#${id}`);
              goTo(id);
            }}
          >
            {phone ? <><span className="wide">{label}</span><span className="narrow">{phone}</span></> : label}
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
  const phone = matchMedia(PHONE).matches;
  const fits = text.offsetHeight < innerHeight - 150;
  scrollTo({ top: phone ? chapter.offsetTop : fits ? top - (innerHeight - text.offsetHeight) / 2 : top - 90 });
  text.focus({ preventScroll: true });
}
