"use client";

import { useEffect, useRef } from "react";

const REST_MS = 3200;
const AFTER_TOUCH_MS = 8000;

/** A row of cards that moves to the next card by itself, only while the reader sees it. */
export function MovingRow(props: React.ComponentProps<"ul">) {
  const row = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = row.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let quietUntil = 0;

    const next = () => {
      const [first, second] = el.children as HTMLCollectionOf<HTMLElement>;
      const end = el.scrollWidth - el.clientWidth;
      if (!second || end < 8 || Date.now() < quietUntil || el.matches(":focus-visible")) return;
      const step = second.offsetLeft - first.offsetLeft;
      el.scrollTo({ left: el.scrollLeft > end - 8 ? 0 : Math.min(end, el.scrollLeft + step), behavior: "smooth" });
    };
    // The reader moves the row, or points at a card: the row waits.
    const wait = (event: Event) => {
      if (event instanceof WheelEvent && Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      if (event.type === "pointermove" && !(event as PointerEvent).movementX) return;
      quietUntil = Date.now() + AFTER_TOUCH_MS;
    };
    const hands = ["pointerdown", "pointermove", "touchmove", "wheel", "keydown"];
    for (const name of hands) el.addEventListener(name, wait, { passive: true });

    const seen = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) timer = window.setInterval(next, REST_MS);
    }, { threshold: 0.6 });
    seen.observe(el);

    return () => {
      seen.disconnect();
      clearInterval(timer);
      for (const name of hands) el.removeEventListener(name, wait);
    };
  }, []);

  return <ul ref={row} {...props} />;
}
