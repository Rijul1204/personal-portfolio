import { type DrawingName, drawings } from "./drawings";

/** Each shape gives random places for the points of light. It is about 4 units large, around the centre. */
export type Place = [number, number, number];
export type Sampler = () => Place;
type Line = [from: Place, to: Place, weight?: number];

const { sin, cos, sqrt, abs, pow, hypot, max, min, acos, exp, PI, random } = Math;
const TURN = 2 * PI;

/** A small random spread around zero. */
const spread = () => random() + random() + random() - 1.5;
const near = (p: Place, by: number): Place => [p[0] + spread() * by, p[1] + spread() * by, p[2] + spread() * by];
const pick = <T>(list: readonly T[]): T => list[(random() * list.length) | 0];
const side = () => pick([-1, 1]);

function lines(list: Line[], blur: number): Sampler {
  let total = 0;
  const ends = list.map(([a, b, weight = 1]) => (total += hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) * weight));
  return () => {
    const at = random() * total;
    let i = 0;
    while (ends[i] < at) i++;
    const [a, b] = list[i];
    const t = random();
    return near([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], blur);
  };
}

/** Parts of a shape, each with its share of the points. The shares add up to 1. */
function mix(...parts: [share: number, sampler: Sampler][]): Sampler {
  return () => {
    let left = random();
    for (const [share, sampler] of parts) if ((left -= share) < 0) return sampler();
    return parts[0][1]();
  };
}

/** A round body: `radius` gives the width at each height. */
function round(radius: (y: number) => number, bottom: number, top: number): Sampler {
  return () => {
    let y: number, r: number;
    do {
      y = bottom + random() * (top - bottom);
      r = radius(y);
    } while (random() * 1.6 > r + 0.25);
    const a = random() * TURN;
    return [cos(a) * r, y, sin(a) * r];
  };
}

const ring = (r: number, y: number, blur = 0.02): Sampler => () => {
  const a = random() * TURN;
  return [cos(a) * r, y + spread() * blur, sin(a) * r];
};

const ball = ([x, y, z]: Place, r: number): Sampler => () => {
  const a = random() * TURN;
  const b = acos(2 * random() - 1);
  return [x + sin(b) * cos(a) * r, y + cos(b) * r, z + sin(b) * sin(a) * r];
};

function box(x: number, y: number, z: number, w: number, h = w, d = w): Line[] {
  const out: Line[] = [];
  for (const a of [-1, 1])
    for (const b of [-1, 1])
      out.push(
        [[x - w / 2, y + (a * h) / 2, z + (b * d) / 2], [x + w / 2, y + (a * h) / 2, z + (b * d) / 2]],
        [[x + (a * w) / 2, y - h / 2, z + (b * d) / 2], [x + (a * w) / 2, y + h / 2, z + (b * d) / 2]],
        [[x + (a * w) / 2, y + (b * h) / 2, z - d / 2], [x + (a * w) / 2, y + (b * h) / 2, z + d / 2]],
      );
  return out;
}

function globe(): Sampler {
  const R = 2.3;
  const city = (lat: number, lon: number): Place => {
    const a = (lat * PI) / 180;
    const o = ((lon + 170) * PI) / 180;
    return [cos(a) * sin(o) * R, sin(a) * R, cos(a) * cos(o) * R];
  };
  const dhaka = city(23.8, 90.4);
  const singapore = city(1.35, 103.8);
  const vancouver = city(49.3, -123.1);
  const flight = (a: Place, b: Place): Sampler => () => {
    const t = random();
    const p: Place = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    const height = R + sin(t * PI) * hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) * 0.14;
    const k = height / hypot(...p);
    return near([p[0] * k, p[1] * k, p[2] * k], 0.02);
  };
  const circles: Sampler = () => {
    const w = (((random() * 30) | 0) / 30) * PI;
    const a = random() * TURN;
    return [sin(w) * cos(a) * 2.28, cos(w) * 2.28, sin(w) * sin(a) * 2.28];
  };
  return mix(
    [0.62, circles],
    [0.1, flight(dhaka, singapore)],
    [0.16, flight(singapore, vancouver)],
    [0.12, () => near(pick([dhaka, singapore, vancouver]), 0.1)],
  );
}

function crystal(): Sampler {
  const out: Line[] = [];
  const stones = [
    [0, 0, 4.4, 0.85, 0], [1.25, 0.4, 2.9, 0.6, 0.22], [-1.2, 0.35, 2.6, 0.6, -0.24],
    [0.5, -1.1, 3.2, 0.55, 0.1], [-0.7, -0.9, 2.1, 0.5, -0.15], [0.2, 1.2, 1.7, 0.45, 0.05],
  ];
  for (const [x, z, h, r, lean] of stones) {
    const p = (k: number, y: number, q: number): Place => [
      x + cos((k * PI) / 3) * r * q + lean * y, y - 2.2, z + sin((k * PI) / 3) * r * q,
    ];
    for (let k = 0; k < 6; k++) {
      out.push(
        [p(k, 0, 0.7), p(k, h * 0.75, 1), 1.3], [p(k, h * 0.75, 1), p(k + 1, h * 0.75, 1)],
        [p(k, 0, 0.7), p(k + 1, 0, 0.7)], [p(k, h * 0.75, 1), p(0, h, 0), 1.3],
      );
      for (let q = 1; q < 5; q++) out.push([p(k + q / 5, 0, 0.62), p(k + q / 5, h * 0.75, 0.88), 0.22]);
    }
  }
  return lines(out, 0.012);
}

/** Two data stores that stay the same: DynamoDB and OpenSearch. */
function sync(): Sampler {
  const store = (x: number): Sampler => () => {
    const y = ((random() * 3) | 0) * 1.05 - 1.45;
    const part = random();
    const a = random() * TURN;
    if (part < 0.45) return [x + cos(a) * 1.02, y + pick([0, 0.75]), sin(a) * 1.02];
    if (part < 0.7) {
      const r = sqrt(random());
      return [x + cos(a) * r, y + 0.75, sin(a) * r];
    }
    return [x + cos(a) * 1.02, y + random() * 0.75, sin(a) * 1.02];
  };
  const streams: Sampler = () => {
    const k = (random() * 5) | 0;
    const t = random();
    return [
      -0.75 + t * 1.5,
      -1.05 + k * 0.55 + sin(t * PI) * 0.35 * (k % 2 ? 1 : -1) + spread() * 0.02,
      cos(k * 1.3) * 0.5 + spread() * 0.02,
    ];
  };
  return mix([0.34, store(-1.75)], [0.34, store(1.75)], [0.32, streams]);
}

function bagel(): Sampler {
  const seeds = Array.from({ length: 110 }, () => [random() * TURN, 0.25 + random() * 1.7]);
  const on = (a: number, b: number, r = 0.86): Place => [
    cos(a) * (1.5 + cos(b) * r), sin(a) * (1.5 + cos(b) * r), sin(b) * r,
  ];
  return mix(
    [0.72, () => on(random() * TURN, random() * TURN)],
    [0.28, () => {
      const [a, b] = pick(seeds);
      return on(a + spread() * 0.025, b + spread() * 0.05, 0.92);
    }],
  );
}

function boxes(): Sampler {
  const out: Line[] = [];
  const heights = [3, 1, 2, 2, 3, 1, 1, 2, 3];
  heights.forEach((h, i) => {
    const x = (((i / 3) | 0) - 1) * 1.25;
    const z = ((i % 3) - 1) * 1.25;
    for (let level = 0; level < h; level++) {
      const y = level * 1.15 - 1.6;
      out.push(
        ...box(x, y, z, 1.02),
        [[x - 0.51, y + 0.51, z], [x + 0.51, y + 0.51, z], 0.7],
        [[x, y + 0.51, z - 0.51], [x, y + 0.51, z + 0.51], 0.35],
      );
    }
  });
  return lines(out, 0.01);
}

function fingerprint(): Sampler {
  return () => {
    let a: number, k: number, x: number, y: number;
    do {
      k = ((random() * 15) | 0) + 0.5;
      a = random() * TURN;
      const r = k * 0.155;
      x = cos(a) * r * 0.78;
      y = sin(a) * r + (sin(a) < 0 ? -r * 0.25 : 0) + sin(x * 3 + k) * 0.05;
    } while (sin(a * 2.3 + k * 2.1) > 0.86);
    return [x + spread() * 0.025, y + 0.2 + spread() * 0.025, cos(x * 0.9) * 0.8 - 0.6 + spread() * 0.02];
  };
}

function bars(): Sampler {
  return () => {
    const i = (random() * 12) | 0;
    const j = (random() * 7) | 0;
    const h = (0.35 + (i / 11) * 2.6) * (0.55 + 0.45 * sin(i * 1.9 + j * 1.3) ** 2);
    const y = random() < 0.4 ? h : random() * h;
    return [(i - 5.5) * 0.36 + (random() - 0.5) * 0.24, y - 1.7, (j - 3) * 0.42 + (random() - 0.5) * 0.24];
  };
}

function bowl(): Sampler {
  const steam: Sampler = () => {
    const k = ((random() * 3) | 0) - 1;
    const t = random();
    return [k * 0.75 + sin(t * 5 + k) * 0.22, 0.45 + t * 1.7, spread() * 0.05];
  };
  return mix(
    [0.62, round((y) => 1.95 * sqrt(max(0, 1 - ((y - 0.05) / 1.6) ** 2)), -1.5, 0.02)],
    [0.12, ring(1.97, 0.05)],
    [0.08, () => ring(0.8, -1.6 + random() * 0.12, 0)()],
    [0.18, steam],
  );
}

function book(): Sampler {
  return () => {
    const part = random();
    const row = (random() * 9) | 0;
    const y = part < 0.55 ? 1.25 - row * 0.31 : part < 0.7 ? pick([-1.6, 1.6]) : (random() - 0.5) * 3.2;
    const x =
      part < 0.55 ? 0.3 + random() * (row % 4 === 3 ? 1 : 1.75)
      : part > 0.7 && part < 0.85 ? pick([0.03, 2.3])
      : random() * 2.3;
    return [side() * x, y * 0.92, sin((x / 2.3) * PI * 0.8) * 0.62 - 0.3 + spread() * 0.012];
  };
}

function trophy(): Sampler {
  const body = (y: number) => {
    if (y > 0.1) return 0.35 + 1.05 * sqrt(min(1, (y - 0.1) / 1.5));
    if (y > -1.15) return 0.16 + 0.2 * exp(-((y + 0.1) ** 2) * 18);
    return y < -1.45 ? 1.15 : 0.95;
  };
  const handles: Sampler = () => {
    const a = -PI * 0.62 + random() * PI * 1.24;
    return [side() * (1.15 + cos(a) * 0.72), 1.1 + sin(a) * 0.7, spread() * 0.05];
  };
  const corner = (i: number): Place => {
    const a = PI / 2 + i * PI * 0.8;
    return [cos(a) * 0.42, 1.15 + sin(a) * 0.42, 1.28];
  };
  const star = lines([0, 1, 2, 3, 4].map((i): Line => [corner(i), corner(i + 1)]), 0);
  return mix([0.6, round(body, -1.8, 1.95)], [0.1, ring(1.42, 1.95)], [0.18, handles], [0.12, star]);
}

function heart(): Sampler {
  return () => {
    const t = random() * TURN;
    const q = pow(random(), 0.18);
    const x = 16 * sin(t) ** 3;
    const y = 13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t);
    return [x * q * 0.135, y * q * 0.135 + 0.3, side() * sqrt(1 - q * q) * 0.95];
  };
}

function bell(): Sampler {
  const body = (y: number) =>
    y > 1.25
      ? 0.22 * sqrt(max(0, 1 - ((y - 1.4) / 0.25) ** 2))
      : 0.38 + 0.62 * pow((1.25 - y) / 2.5, 0.55) + 0.75 * pow(max(0, (-0.45 - y) / 0.8), 2.2);
  const waves: Sampler = () => {
    const r = pick([2.05, 2.4]);
    const a = (random() - 0.5) * 1.1;
    return [side() * cos(a) * r, 0.1 + sin(a) * r, 0];
  };
  return mix([0.72, round(body, -1.25, 1.62)], [0.12, ring(1.76, -1.25, 0.03)], [0.08, ball([0, -1.55, 0], 0.3)], [0.08, waves]);
}

function voice(): Sampler {
  return () => {
    const a = random() * TURN;
    const b = Math.round(acos(2 * random() - 1) * 14) / 14;
    const loud = abs(sin(b * 9) * 0.5 + sin(b * 17) * 0.35);
    const r = 1.45 + (random() < 0.35 ? random() : 0) * loud * 1.1;
    return [sin(b) * cos(a) * r, cos(b) * r, sin(b) * sin(a) * r];
  };
}

function board(): Sampler {
  return mix(
    [0.34, lines(box(0, 0, 0, 4.6, 3, 0.1), 0.012)],
    [0.33, () => {
      const t = random() * TURN;
      return [
        -0.95 + cos(t) * 0.85 + cos(t * 3) * 0.18, 0.2 + sin(t) * 0.8 + sin(t * 2) * 0.2, 0.12 + spread() * 0.03,
      ];
    }],
    [0.26, () => {
      const t = random();
      return [0.35 + t * 1.6, -0.2 + sin(t * 13) * 0.55 * (1 - t * 0.4), 0.12 + spread() * 0.03];
    }],
    [0.07, () => {
      const [x, y] = pick([[-0.2, 0.95], [1.95, -0.4]]);
      return [x + spread() * 0.06, y + spread() * 0.06, 0.3];
    }],
  );
}

/** One group for each kind of skill. */
function stars(): Sampler {
  const centres: Place[] = [[-1.3, 1.2, 0.5], [1.4, 1.1, -0.6], [-1.2, -1.2, -0.6], [1.3, -1.2, 0.6]];
  const links: Line[] = [];
  const balls: [Place, number][] = [];
  centres.forEach((centre, i) => {
    balls.push([centre, 0.26]);
    for (let n = 0; n < [6, 9, 5, 3][i]; n++) {
      const p = near(centre, 0.95);
      balls.push([p, 0.1]);
      links.push([centre, p]);
    }
    centres.slice(i + 1).forEach((other) => links.push([centre, other, 0.35]));
  });
  return mix([0.3, lines(links, 0.01)], [0.7, () => ball(...pick(balls))()]);
}

/** A pencil that draws a play button. */
function pencil(): Sampler {
  const L = 3.3;
  const p = (k: number, x: number, r: number): Place => [x, cos((k * PI) / 3) * r, sin((k * PI) / 3) * r];
  const out: Line[] = [];
  for (let k = 0; k < 6; k++) {
    const [back, tip] = [-L / 2, L / 2 - 0.6];
    out.push(
      [p(k, back, 0.42), p(k, tip, 0.42), 1.4], [p(k, back, 0.42), p(k + 1, back, 0.42)],
      [p(k, tip, 0.42), p(k + 1, tip, 0.42)], [p(k, tip, 0.42), [L / 2 + 0.25, 0, 0], 1.4],
      [p(k, back + 0.35, 0.42), p(k + 1, back + 0.35, 0.42)],
    );
    for (let j = 1; j < 4; j++) out.push([p(k + j / 4, back, 0.385), p(k + j / 4, tip, 0.385), 0.3]);
  }
  const body = lines(out, 0.012);
  const [c, s] = [cos(-2.2), sin(-2.2)];
  const [a, b, d]: Place[] = [[-1.9, 1.1, 0], [-1.9, -1.7, 0], [0.5, -0.3, 0]];
  return mix(
    [0.55, () => {
      const [x, y, z] = body();
      return [x * c - y * s + 1.35, x * s + y * c + 0.75, z + 0.4];
    }],
    [0.45, lines([[a, b, 1.4], [b, d], [d, a]], 0.035)],
  );
}

/** Two notes with one beam. */
function note(): Sampler {
  const head = (x: number, y: number): Sampler => () => {
    const [a, q] = [random() * TURN, sqrt(random())];
    const [u, v] = [cos(a) * 0.62 * q, sin(a) * 0.42 * q];
    return [x + u * 0.93 - v * 0.37, y + u * 0.37 + v * 0.93, spread() * 0.16];
  };
  const beam = (top: number): Sampler => () => {
    const t = random();
    return [-0.62 + t * 2.3, top + t * 0.5 + (random() - 0.5) * 0.34, spread() * 0.1];
  };
  return mix(
    [0.2, head(-1.2, -1.5)], [0.2, head(1.1, -1)],
    [0.26, lines([[[-0.62, -1.4, 0], [-0.62, 1.4, 0]], [[1.68, -0.9, 0], [1.68, 1.9, 0]]], 0.035)],
    [0.2, beam(1.4)], [0.14, beam(0.86)],
  );
}

function page(): Sampler {
  return mix(
    [0.3, lines(box(0, 0, 0, 2.9, 3.9, 0.06), 0.012)],
    [0.1, () => [-1.05 + random() * 1.5, 1.4 + spread() * 0.05, 0.05]],
    [0.6, () => {
      const row = (random() * 10) | 0;
      return [-1.05 + random() * (row % 4 === 3 ? 1.2 : 2.1), 0.95 - row * 0.27 + spread() * 0.015, 0.05];
    }],
  );
}

function bulb(): Sampler {
  const glass = (y: number) =>
    y > -0.35 ? 1.35 * sqrt(max(0, 1 - ((y - 0.7) / 1.35) ** 2)) + 0.02 : 0.55 + 0.27 * pow((y + 1) / 0.65, 1.6);
  const screw: Sampler = () => {
    const k = (random() * 4) | 0;
    const a = random() * TURN;
    return [cos(a) * (0.56 - k * 0.05), -1.08 - k * 0.18 + sin(a) * 0.03, sin(a) * (0.56 - k * 0.05)];
  };
  const wire: Sampler = () => {
    const t = random();
    return [(t - 0.5) * 0.9, 0.35 + abs(sin(t * PI * 4)) * 0.42, sin(t * PI * 4) * 0.12];
  };
  const legs: Sampler = () => {
    const t = random();
    return [side() * (0.3 + t * 0.15), -1 + t * 1.35, 0];
  };
  return mix([0.6, round(glass, -1, 2.05)], [0.2, screw], [0.12, wire], [0.08, legs]);
}

/** A flat drawing as a shape, with a little depth. */
function drawn(name: DrawingName): Sampler {
  const [W, H] = [400, 300];
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.scale(2, 2);
  ctx.fillStyle = ctx.strokeStyle = "#fff";
  drawings[name](ctx);
  const { data } = ctx.getImageData(0, 0, W, H);
  const inside: number[] = [];
  for (let i = 0; i < W * H; i++) if (data[i * 4 + 3] > 127) inside.push(i);
  return () => {
    const i = pick(inside);
    return [((i % W) + random() - W / 2) * 0.0155, -(((i / W) | 0) + random() - H / 2) * 0.0155, spread() * 0.16];
  };
}
const plane = () => drawn("plane");
const doubleP = () => drawn("doubleP");
const smile = () => drawn("smile");
const baby = () => drawn("baby");

/** Words made of points. `font` is the font family of the page. */
export function words(rows: string[], width: number, font: string): Sampler {
  const canvas = document.createElement("canvas");
  const W = 1100;
  const H = rows.length * 250;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  ctx.font = `700 230px ${font}`;
  const size = 230 * min(1, ...rows.map((row) => 1080 / ctx.measureText(row).width));
  ctx.font = `700 ${size}px ${font}`;
  rows.forEach((row, i) => ctx.fillText(row, W / 2, H / 2 + (i - (rows.length - 1) / 2) * size * 0.98));
  const { data } = ctx.getImageData(0, 0, W, H);
  const inside: [number, number][] = [];
  for (let y = 0; y < H; y += 2)
    for (let x = 0; x < W; x += 2)
      if (data[(y * W + x) * 4 + 3] > 120) inside.push([((x - W / 2) / W) * width, (-(y - H / 2) / W) * width]);
  return () => {
    const [x, y] = pick(inside);
    return [x + spread() * 0.012, y + spread() * 0.012, spread() * 0.18];
  };
}

export const shapes = {
  globe, crystal, sync, bagel, boxes, fingerprint, bars, bowl, book, trophy, stars, heart, bell, voice, board, pencil,
  page, bulb, note, plane, doubleP, smile, baby,
};
export type ShapeName = keyof typeof shapes;
