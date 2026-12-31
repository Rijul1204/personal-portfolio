"use client";

import { useEffect, useRef } from "react";
import { type DrawingName, drawings } from "./drawings";
import { type ShapeName, shapes } from "./shapes";

export type PictureName = DrawingName | ShapeName;

const GOLDEN: PictureName[] = ["firstCup", "starCup", "medal", "laurel", "trophy"];

/** A small still picture made of points of light. */
export function LightPicture({ name, golden = GOLDEN.includes(name) }: { name: PictureName; golden?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    let width = 0;
    const draw = () => {
      if (!canvas.clientWidth || canvas.clientWidth === width) return;
      width = canvas.clientWidth;
      paint(canvas, name, golden);
    };
    // Paint only near the screen. A hidden picture costs nothing.
    let close = false;
    const seen = new IntersectionObserver(([entry]) => {
      close = entry.isIntersecting;
      if (close) draw();
    }, { rootMargin: "400px" });
    const size = new ResizeObserver(() => close && draw());
    seen.observe(canvas);
    size.observe(canvas);
    return () => {
      seen.disconnect();
      size.disconnect();
    };
  }, [name, golden]);

  return <canvas ref={ref} aria-hidden="true" />;
}

function paint(canvas: HTMLCanvasElement, name: PictureName, golden: boolean) {
  const { clientWidth: w, clientHeight: h } = canvas;
  const density = Math.min(2, devicePixelRatio);
  canvas.width = w * density;
  canvas.height = h * density;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(density, density);
  ctx.globalCompositeOperation = "lighter";
  const next = name in drawings ? flat(name as DrawingName, w, h) : solid(name as ShapeName, w, h);
  // Letters need more points, and smaller ones.
  const [many, size] = name === "oval" ? [2.6, 0.62] : [1, 1];
  const count = Math.min(9000, 1500 + w * h * (golden ? 0.09 : 0.045)) * many;
  for (let i = 0; i < count; i++) {
    const [x, y] = next();
    const light = 0.35 + Math.random() * 0.65;
    ctx.fillStyle = golden && Math.random() < 0.75 ? `rgba(255,222,150,${light})` : `rgba(150,236,255,${light})`;
    ctx.beginPath();
    ctx.arc(x, y, (0.4 + Math.random() * 0.7) * size, 0, 7);
    ctx.fill();
  }
}

function flat(name: DrawingName, w: number, h: number) {
  const [W, H] = [400, 300];
  const paper = document.createElement("canvas");
  paper.width = W;
  paper.height = H;
  const c = paper.getContext("2d", { willReadFrequently: true })!;
  c.scale(2, 2);
  c.fillStyle = c.strokeStyle = "#fff";
  drawings[name](c);
  const { data } = c.getImageData(0, 0, W, H);
  const inside: number[] = [];
  for (let i = 0; i < W * H; i++) if (data[i * 4 + 3] > 127) inside.push(i);
  const k = Math.min(w / W, h / H) * 0.94;
  return (): [number, number] => {
    const i = inside[(Math.random() * inside.length) | 0];
    return [w / 2 + ((i % W) + Math.random() - W / 2) * k, h / 2 + (((i / W) | 0) + Math.random() - H / 2) * k];
  };
}

/** The same shape as the large one behind the text, seen a little from the side. */
function solid(name: ShapeName, w: number, h: number) {
  const next = shapes[name]();
  const k = Math.min(w, h) / 5.4;
  const [c, s] = [Math.cos(0.45), Math.sin(0.45)];
  return (): [number, number] => {
    const [x, y, z] = next();
    const deep = z * c - x * s;
    return [w / 2 + (x * c + z * s) * k, h / 2 - (y * 0.98 - deep * 0.18) * k];
  };
}
