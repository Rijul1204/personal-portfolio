"use client";

import { useEffect, useRef } from "react";

interface Flake {
  /** Place on the screen, from 0 to 1. */
  x: number;
  y: number;
  /** From 0.35 (far and small) to 1 (near). */
  near: number;
  phase: number;
  golden: boolean;
  /** Seconds that it still lies on the glass. */
  rest: number;
}

/** A few quiet flakes of golden light. Some land on an element with `data-snow` and glow there for a moment. */
export function Snow({ flakes: count }: { flakes?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const gold = glow("#ffe6a3", "#ffc24a40");
    const ice = glow("#e9fdff", "#9feaff30");
    const flakes: Flake[] = Array.from({ length: count ?? (innerWidth <= 900 ? 30 : 60) }, () => ({
      x: Math.random(), y: Math.random(), near: 0.35 + Math.random() * 0.65,
      phase: Math.random() * 7, golden: Math.random() < 0.8, rest: 0,
    }));
    let scale = 1;
    const resize = () => {
      scale = Math.min(2, devicePixelRatio);
      canvas.width = canvas.clientWidth * scale;
      canvas.height = canvas.clientHeight * scale;
    };
    resize();

    let last = performance.now();
    let id = 0;
    const draw = (now: number) => {
      id = requestAnimationFrame(draw);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const [w, h] = [canvas.clientWidth, canvas.clientHeight];
      if (w === 0) return;
      const glasses = [...document.querySelectorAll<HTMLElement>("[data-snow]")];
      const ledges = glasses.map((glass) => glass.getBoundingClientRect());
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const f of flakes) {
        if (f.rest > 0) {
          f.rest -= dt;
          if (f.rest <= 0) f.y += 2 / h;
        } else {
          const before = f.y * h;
          f.y += (dt * (13 + f.near * 24)) / h;
          f.x += Math.sin(now * 0.0005 + f.phase) * dt * 0.012;
          const [x, y] = [f.x * w, f.y * h];
          const ledge = ledges.find((r) => before < r.top + 1 && y >= r.top + 1 && x > r.left + 20 && x < r.right - 20);
          if (ledge && f.golden && Math.random() < 0.85) {
            f.y = (ledge.top + 1) / h;
            f.rest = 2 + Math.random() * 5;
          }
          if (f.y > 1.03) {
            f.y = -0.03;
            f.x = Math.random();
          }
        }
        const size = f.rest > 0 ? 15 : 7 + f.near * 13;
        const light = f.rest > 0 ? Math.min(1, f.rest) * 0.95 : 0.28 + 0.5 * f.near;
        ctx.globalAlpha = Math.max(0, light * (0.72 + 0.28 * Math.sin(now * 0.0014 + f.phase * 3)));
        ctx.drawImage(f.golden ? gold : ice, f.x * w - size / 2, f.y * h - size / 2, size, size);
      }
      // The shine on the glass moves a little with time and with the scroll.
      for (const glass of glasses) {
        glass.style.setProperty("--shine", `${18 + ((scrollY * 0.05 + now * 0.004) % 74)}%`);
        glass.style.setProperty("--tilt", `${Math.sin(scrollY * 0.002) * 40}deg`);
      }
    };
    id = requestAnimationFrame(draw);
    addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(id);
      removeEventListener("resize", resize);
    };
  }, [count]);

  return <canvas ref={ref} className="snow" aria-hidden="true" />;
}

function glow(core: string, halo: string): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  const light = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  light.addColorStop(0, "#fffdf0");
  light.addColorStop(0.1, core);
  light.addColorStop(0.32, halo);
  light.addColorStop(1, "transparent");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, 64, 64);
  return canvas;
}
