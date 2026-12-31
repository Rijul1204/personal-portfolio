"use client";

import { type CSSProperties, type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from "react";

/** A part of the text: its title, and how far down the page it begins (0 to 1). */
interface Part {
  name: string;
  at: number;
}

const limit = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);
const percent = (part: number) => `${part * 100}%`;

/** A line at the left edge with a knob. Pull the knob to move through the text. Each dot is one part. */
export function ReadingSlider() {
  const ref = useRef<HTMLDivElement>(null);
  /** The distance between the finger and the middle of the knob. `null` while nobody holds it. */
  const grip = useRef<number | null>(null);
  const [parts, setParts] = useState<Part[]>([]);
  const [at, setAt] = useState(0);

  useEffect(() => {
    const measure = () => {
      const heads = [...document.querySelectorAll<HTMLElement>(".paper h2")];
      const place = (head: HTMLElement) => (head.getBoundingClientRect().top + scrollY - 40) / limit();
      setParts([{ name: "Start", at: 0 }, ...heads.map((head) => ({ name: head.textContent ?? "", at: Math.min(1, place(head)) }))]);
      setAt(scrollY / limit());
    };
    const move = () => setAt(Math.min(1, Math.max(0, scrollY / limit())));
    // Pictures and comments arrive later and make the page longer.
    const size = new ResizeObserver(measure);
    size.observe(document.body);
    addEventListener("scroll", move, { passive: true });
    addEventListener("resize", measure);
    return () => {
      size.disconnect();
      removeEventListener("scroll", move);
      removeEventListener("resize", measure);
    };
  }, []);

  const pull = (event: PointerEvent) => {
    if (grip.current === null) return;
    const line = ref.current!.getBoundingClientRect();
    scrollTo({ top: ((event.clientY - grip.current - line.top) / line.height) * limit(), behavior: "instant" });
  };
  const hold = (event: PointerEvent) => {
    if (event.button !== 0) return;
    event.preventDefault();
    const slider = ref.current!;
    slider.setPointerCapture(event.pointerId);
    slider.dataset.held = "";
    const line = slider.getBoundingClientRect();
    const away = event.clientY - (line.top + at * line.height);
    // On the knob: keep the grip. Beside it: the knob comes to the finger.
    grip.current = Math.abs(away) < 18 ? away : 0;
    pull(event);
  };
  const release = () => {
    grip.current = null;
    delete ref.current!.dataset.held;
  };
  const key = (event: KeyboardEvent) => {
    const page = innerHeight * 0.9;
    const by = { ArrowDown: 80, ArrowUp: -80, PageDown: page, PageUp: -page, Home: -limit(), End: limit() }[event.key];
    if (by === undefined) return;
    event.preventDefault();
    scrollBy({ top: by, behavior: "instant" });
  };

  const now = parts.findLast((part) => at >= part.at - 0.001)?.name ?? "Start";
  return (
    <div
      ref={ref}
      className="slider"
      role="slider"
      tabIndex={0}
      aria-label="Move through the text"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(at * 100)}
      aria-valuetext={now}
      style={{ "--at": percent(at) } as CSSProperties}
      onPointerDown={hold}
      onPointerMove={pull}
      onPointerUp={release}
      onPointerCancel={release}
      onKeyDown={key}
    >
      {parts.map((part) => <i key={part.name} style={{ top: percent(part.at) }} data-past={at >= part.at - 0.001 || undefined} />)}
      <b />
      <span>{now}</span>
    </div>
  );
}
