"use client";

import { useEffect, useRef } from "react";
import { createAir, type Push, ROOM } from "./air";

/** How fast the air moves. 1 is the real calculation. */
const PACE = 0.28;
const STRENGTH = 4.2;
/** Seconds after a thread: the last smoke fades, and then the calculation sleeps until the next thread. */
const FADES_AFTER = 5;
const SLEEPS_AFTER = 9;

const between = (a: number, b: number) => a + Math.random() * (b - a);

/** One quiet thread of smoke that rises from the bottom, only sometimes, like an incense stick. */
export function Smoke() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let air: ReturnType<typeof createAir> = null;
    try {
      air = createAir(ref.current!);
    } catch {
      // The page is complete without smoke.
    }
    if (!air) return;
    const canvas = ref.current!;
    const { step, clear, resize } = air;

    let thread: { x: number; life: number; age: number; phase: number } | null = null;
    let pause = 0.15;
    let calm = 0;
    let asleep = false;
    let time = Math.random() * 90;
    let last = performance.now();
    let scrolled = scrollY;
    let id = 0;
    const push: Push = { source: [0.5, 0.02, 0], pointer: [0, 0, 0], pointerMove: [0, 0], scroll: 0 };

    const breathe = (dt: number) => {
      if (thread) {
        thread.age += dt;
        const { x, age, life, phase } = thread;
        const part = Math.min(1, age / life);
        push.source = [
          x + Math.sin(age * 0.25 + phase) * 0.012,
          0.018 + 0.004 * Math.sin(age * 0.4),
          STRENGTH * Math.sin(part * Math.PI) ** 2 * (0.85 + 0.15 * Math.sin(age * 0.6)),
        ];
        if (part < 1) return;
        thread = null;
        push.source[2] = 0;
        pause = between(11, 20);
        calm = 0;
        return;
      }
      calm += dt;
      pause -= dt;
      if (pause <= 0) thread = { x: 0.5 + between(-0.3, 0.3) / ROOM, life: between(13, 17), age: 0, phase: between(0, 6) };
    };

    const frame = (now: number) => {
      id = requestAnimationFrame(frame);
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      if (dt <= 0) return;
      breathe(dt);
      const moved = scrollY - scrolled;
      scrolled = scrollY;
      canvas.style.opacity = !thread && calm > FADES_AFTER ? "0" : "1";
      if (!thread && calm > SLEEPS_AFTER) {
        if (!asleep) clear();
        asleep = true;
        return;
      }
      asleep = false;
      push.scroll = Math.max(-1.2, Math.min(1.2, moved * 0.02));
      time += dt * PACE;
      step(dt * PACE, time, push);
      push.pointerMove = [0, 0];
    };

    const move = (e: PointerEvent) => {
      const x = 0.5 + (e.clientX / innerWidth - 0.5) / ROOM;
      const y = 1 - e.clientY / innerHeight;
      const [oldX, oldY, on] = push.pointer;
      if (on) push.pointerMove = [(x - oldX) * (innerWidth / innerHeight) * ROOM * 5, (y - oldY) * 5];
      push.pointer = [x, y, 1];
    };
    const leave = () => {
      push.pointer[2] = 0;
    };

    id = requestAnimationFrame(frame);
    addEventListener("resize", resize);
    addEventListener("pointermove", move);
    addEventListener("pointerup", leave);
    return () => {
      cancelAnimationFrame(id);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", leave);
    };
  }, []);

  return <canvas ref={ref} className="smoke" aria-hidden="true" />;
}
