"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { live, type MoveName } from "./living";

interface PictureProps {
  src: string;
  alt: string;
  /** Lets small parts of the picture move. The mask stands beside the picture. */
  moves?: MoveName;
  /** A word above each half of a picture that compares two things. */
  left?: string;
  right?: string;
}

/** A picture in a post, a little wider than the text. */
export function Picture({ src, alt, moves, left, right }: PictureProps) {
  const figure = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!moves || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [image, canvas] = [figure.current!.querySelector("img")!, figure.current!.querySelector("canvas")!];
    let stop = () => {};
    let gone = false;
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      live(image, canvas, moves, src.slice(0, src.lastIndexOf("/")))
        .then((end) => (gone ? end() : (stop = end)))
        // The still picture stays.
        .catch(() => canvas.remove());
    }, { rootMargin: "500px" });
    near.observe(figure.current!);
    return () => {
      gone = true;
      near.disconnect();
      stop();
    };
  }, [moves, src]);

  return (
    <figure className="wide" ref={figure}>
      {left && right && <figcaption className="halves"><span>{left}</span><b>{right}</b></figcaption>}
      <Image src={src} alt={alt} width={1600} height={900} sizes="(max-width: 940px) 100vw, 900px" />
      {moves && <canvas aria-hidden="true" />}
    </figure>
  );
}
