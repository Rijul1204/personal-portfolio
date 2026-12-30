"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { Smoke } from "./Smoke";
import { type Sampler, type ShapeName, shapes, words } from "./shapes";

/** Colours of a chapter: edge and glow of the ground, then the two colours of the points. */
const COLOURS = [
  ["#042a52", "#0b86b8", "#6fe9ff", "#ffffff"],
  ["#032b5c", "#0c62c4", "#7cc4ff", "#b9fff0"],
  ["#04364a", "#0b9aa6", "#8ff6ff", "#ffffff"],
  ["#033a3f", "#0a9a7c", "#77ffcf", "#d9fff6"],
  ["#05284f", "#1277c9", "#8fd0ff", "#8dffe0"],
].map((set) => set.map((c) => new THREE.Color(c)));

const SPIN = { still: 0, turn: 1, swing: 2 };
const SCALE: Record<string, number> = { sync: 0.92, stars: 0.92, pencil: 0.84, hello: 1.25 };

const VERTEX = `
attribute vec3 b; attribute float r;
uniform float t, u, px, beat; uniform vec3 m, oa, ob; uniform vec2 w;
varying float a, h;
vec3 place(vec3 p, vec3 o, float spin) {
  float k = spin < .5 ? sin(t * .35) * .07 : spin < 1.5 ? t * .22 : sin(t * .4) * .5 - .25;
  float c = cos(k), s = sin(k);
  p.xz = mat2(c, -s, s, c) * p.xz;
  if (spin > .5) { float e = cos(.16), f = sin(.16); p.yz = mat2(e, f, -f, e) * p.yz; }
  return p * o.z * (1. + beat * .06) + vec3(o.xy, 0.);
}
void main() {
  float f = clamp((u - r * .35) / .65, 0., 1.);
  f = f * f * (3. - 2. * f);
  vec3 p = mix(place(position, oa, w.x), place(b, ob, w.y), f);
  p += f * (1. - f) * 4. * vec3(sin(r * 91. + t * .8), cos(r * 57. + t), sin(r * 33. - t)) * .85;
  p += .012 * vec3(sin(t * 1.7 + r * 80.), cos(t * 1.3 + r * 60.), 0.);
  vec2 d = p.xy - m.xy; float l = length(d);
  p.xy += normalize(d + .0001) * exp(-l * l * 2.6) * .5;
  p.z += exp(-l * l * 2.) * .5;
  vec4 v = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * v;
  gl_PointSize = px * (1.1 + r * r * 2.6) * 9. / -v.z;
  a = .3 + .7 * r;
  h = clamp(.5 + p.y * .16 + (fract(r * 7.3) - .5) * .7, 0., 1.);
}`;

const FRAGMENT = `
uniform vec3 c1, c2; varying float a, h;
void main() {
  float d = length(gl_PointCoord - .5);
  if (d > .5) discard;
  gl_FragColor = vec4(mix(c1, c2, h), a * smoothstep(.5, .08, d) * .75);
}`;

/** Points of light behind the text. They change their shape when the reader moves to the next chapter. */
export function Points() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    let stop: (() => void) | undefined;
    let gone = false;
    const font = getComputedStyle(document.documentElement).getPropertyValue("--font-display").trim();
    document.fonts.load(`700 100px ${font}`).finally(() => {
      if (gone) return;
      try {
        stop = start(canvas, font);
      } catch {
        // No WebGL: the page stays complete, with the coloured ground and all the text.
      }
    });
    return () => {
      gone = true;
      stop?.();
    };
  }, []);

  return (
    <>
      <div className="ground" />
      <Smoke />
      <canvas ref={canvasRef} className="points" aria-hidden="true" />
    </>
  );
}

function start(canvas: HTMLCanvasElement, font: string) {
  const chapters = [...document.querySelectorAll<HTMLElement>("[data-shape]")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement.style;
  /** Phones and upright tablets: the shape stands above the text. The same width as in globals.css. */
  const small = innerWidth <= 900;
  const count = small ? 20000 : 46000;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);

  const distance = small ? 11 : 9;
  const screenWidth = 2 * Math.tan(Math.PI / 8) * distance * (innerWidth / innerHeight);
  const sampler = (name: string): Sampler => {
    if (name === "name") return words(small ? ["Rashedul", "Hasan", "Rijul"] : ["Rashedul", "Hasan Rijul"], Math.min(small ? 5.4 : 9.6, screenWidth * 0.86), font);
    if (name === "hello") return words(["Hello"], small ? 3.8 : 4.8, font);
    return shapes[name as ShapeName]();
  };
  const ready: Float32Array[] = [];
  const places = (i: number) => {
    if (!ready[i]) {
      const next = sampler(chapters[i].dataset.shape!);
      ready[i] = new Float32Array(count * 3);
      for (let k = 0; k < count; k++) ready[i].set(next(), k * 3);
    }
    return ready[i];
  };

  const geometry = new THREE.BufferGeometry();
  const from = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
  const to = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
  geometry.setAttribute("position", from);
  geometry.setAttribute("b", to);
  geometry.setAttribute("r", new THREE.BufferAttribute(Float32Array.from({ length: count }, Math.random), 1));
  const uniforms = {
    t: { value: 0 }, u: { value: 0 }, beat: { value: 0 },
    px: { value: renderer.getPixelRatio() * (small ? 0.85 : 1) },
    m: { value: new THREE.Vector3(99, 99, 0) },
    oa: { value: new THREE.Vector3() }, ob: { value: new THREE.Vector3() }, w: { value: new THREE.Vector2() },
    c1: { value: new THREE.Color() }, c2: { value: new THREE.Color() },
  };
  const material = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms,
    vertexShader: VERTEX, fragmentShader: FRAGMENT,
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;

  const dustPlaces = new Float32Array(900 * 3);
  for (let i = 0; i < 900; i++)
    dustPlaces.set([(Math.random() - 0.5) * 26, (Math.random() - 0.5) * 14, -Math.random() * 9], i * 3);
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPlaces, 3));
  const dustMaterial = new THREE.PointsMaterial({ color: "#9ff3ff", size: 0.035, transparent: true, opacity: 0.45, depthWrite: false });
  const dust = new THREE.Points(dustGeometry, dustMaterial);
  scene.add(points, dust);

  let tops: number[] = [];
  let height = innerHeight;
  const measure = () => {
    tops = chapters.map((chapter) => chapter.getBoundingClientRect().top + scrollY);
  };
  const resize = () => {
    height = innerHeight;
    renderer.setSize(innerWidth, height, false);
    camera.aspect = innerWidth / height;
    camera.position.z = distance;
    camera.updateProjectionMatrix();
    measure();
  };
  resize();

  /** Where the shape of a chapter stands: x, y and size. */
  const spot = (i: number): [number, number, number] => {
    const name = chapters[i].dataset.shape!;
    if (name === "name") return [0, small ? 0.9 : 0.75, 1];
    if (small) return [0, 1.75, name === "hello" ? 1 : 0.6];
    // The shape stays in the right half of the screen, also on an upright tablet.
    const fit = Math.min(1, (screenWidth * 0.5) / 5.1);
    return [(innerWidth / height) * 1.65, 0, (SCALE[name] ?? 1.08) * fit];
  };
  const spin = (i: number) => SPIN[(chapters[i].dataset.spin ?? "swing") as keyof typeof SPIN];

  let a = -1;
  let b = -1;
  const show = (nextA: number, nextB: number) => {
    if (nextA !== a) {
      from.copyArray(places(nextA));
      from.needsUpdate = true;
      a = nextA;
    }
    if (nextB !== b) {
      to.copyArray(places(nextB));
      to.needsUpdate = true;
      b = nextB;
    }
    uniforms.oa.value.set(...spot(a));
    uniforms.ob.value.set(...spot(b));
    uniforms.w.value.set(spin(a), spin(b));
  };

  /** The chapter on the screen. 2.4 means: 40% of the way from chapter 2 to chapter 3. */
  const reading = () => {
    const y = scrollY + height * 0.55;
    let i = 0;
    while (i < tops.length - 1 && tops[i + 1] <= y) i++;
    if (i === tops.length - 1) return i;
    const gap = tops[i + 1] - tops[i];
    // Steps of the story stand close together: the change is short, so that each picture is complete for a while.
    const change = gap < height ? gap * 0.3 : height * 0.6;
    const way = (y - (tops[i + 1] - change)) / change;
    return i + Math.min(0.9999, Math.max(0, way));
  };

  const pointer = new THREE.Vector3(99, 99, 0);
  const move = (e: PointerEvent) => {
    const half = Math.tan(Math.PI / 8) * camera.position.z;
    pointer.set(((e.clientX / innerWidth) * 2 - 1) * half * camera.aspect, -((e.clientY / height) * 2 - 1) * half, 0);
  };
  let beat = 0;
  const toggle = () => {
    measure();
    if (clock.elapsedTime > 1) beat = 1;
  };

  const ground = new THREE.Color();
  const glow = new THREE.Color();
  const clock = new THREE.Clock();
  let now = reading();
  let jump: { from: number; to: number; done: number } | null = null;
  let frameId = 0;

  const frame = () => {
    frameId = requestAnimationFrame(frame);
    const dt = Math.min(0.05, clock.getDelta());
    const goal = reading();
    let first: number, second: number, part: number;
    // A click in the menu can pass many chapters: then the points go straight to the new shape.
    if (!jump && Math.abs(goal - now) > 1.6) jump = { from: Math.round(now), to: Math.round(goal), done: 0 };
    if (jump) {
      jump.done = Math.min(1, jump.done + dt / (calm ? 0.01 : 1.5));
      [first, second, part] = [jump.from, jump.to, jump.done];
      if (part >= 1) {
        now = second;
        jump = null;
      }
    } else {
      now += (goal - now) * (calm ? 1 : 1 - Math.exp(-dt * 6));
      first = Math.min(chapters.length - 2, Math.floor(now));
      second = first + 1;
      part = now - first;
    }
    show(first, second);

    const time = calm ? 0 : clock.elapsedTime;
    uniforms.u.value = part;
    uniforms.t.value = time;
    uniforms.m.value.lerp(pointer, 0.16);
    beat *= 0.93;
    uniforms.beat.value = calm ? 0 : beat;
    const [p, q] = [COLOURS[first % 5], COLOURS[second % 5]];
    uniforms.c1.value.copy(p[2]).lerp(q[2], part);
    uniforms.c2.value.copy(p[3]).lerp(q[3], part);
    root.setProperty("--edge", `#${ground.copy(p[0]).lerp(q[0], part).getHexString()}`);
    root.setProperty("--glow", `#${glow.copy(p[1]).lerp(q[1], part).getHexString()}`);
    root.setProperty("--glow-x", small ? "50%" : `${first ? 72 : 50 + 22 * part}%`);
    dust.rotation.z = time * 0.006;
    dust.position.y = (now % 4) * 0.4;
    renderer.render(scene, camera);
  };

  const size = new ResizeObserver(measure);
  size.observe(document.body);
  addEventListener("resize", resize);
  addEventListener("pointermove", move);
  document.addEventListener("toggle", toggle, true);
  frame();

  return () => {
    cancelAnimationFrame(frameId);
    size.disconnect();
    removeEventListener("resize", resize);
    removeEventListener("pointermove", move);
    document.removeEventListener("toggle", toggle, true);
    geometry.dispose();
    material.dispose();
    dustGeometry.dispose();
    dustMaterial.dispose();
    renderer.dispose();
  };
}
