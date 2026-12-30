/**
 * Moving air on the GPU, small enough for a phone ("stable fluids"). Warm smoke rises, turns, mixes and fades.
 * Noise formulas looked torn on Android, because phones round them differently. Here only real textures are used.
 */

/** The air is wider than the screen, so that the smoke does not hit a wall at the edge that we see. */
export const ROOM = 1.8;

const RISE = 0.95;
const FADE = 0.16;
const DENSITY = 2.6;
const MOST = 0.3;
const PRESSURE_STEPS = 14;

const VERTEX = `#version 300 es
precision highp float; in vec2 a; out vec2 u;
void main() { u = a * .5 + .5; gl_Position = vec4(a, 0, 1); }`;

const HEAD = `#version 300 es
precision highp float; precision highp sampler2D;
in vec2 u; out vec4 c;
uniform sampler2D V, D, P;
uniform vec2 px, dp, as;
uniform float dt, t;
`;

/** The air carries itself, and slowly comes to rest. */
const MOVE = `void main() { vec2 v = texture(V, u).xy; c = texture(V, u - v * dt / as) * (1. - .85 * dt); }`;

/** Warm smoke rises. Small curls stay alive. The scroll and the finger push a little. */
const PUSH = `uniform vec3 m; uniform vec2 mv; uniform float sc;
void main() {
  vec2 v = texture(V, u).xy; float d = texture(D, u).x;
  vec2 X = vec2(px.x, 0), Y = vec2(0, px.y);
  float w = texture(V, u + X).y - texture(V, u - X).y - texture(V, u + Y).x + texture(V, u - Y).x;
  vec2 n = vec2(
    abs(texture(V, u + 2. * X).y - v.y) - abs(texture(V, u - 2. * X).y - v.y),
    abs(texture(V, u + 2. * Y).x - v.x) - abs(texture(V, u - 2. * Y).x - v.x));
  n /= length(n) + .02;
  v += vec2(n.y, -n.x) * w * 12.8 * dt;
  vec2 q = u * as;
  // Calm at the bottom, like an incense stick, and small turns higher up.
  v += dt * (.03 + .26 * smoothstep(.12, .8, u.y)) * vec2(
    sin(q.y * 7. + t * .5) + sin(q.y * 13. - t * .8 + q.x * 4.) * .6,
    cos(q.x * 6. - t * .4) * .5 + cos(q.x * 15. + t * .7 + q.y * 5.) * .35);
  v.y += dt * (d * ${RISE} + sc);
  vec2 g = (u - m.xy) * as;
  v += mv * exp(-dot(g, g) * 90.) * m.z;
  v.x *= smoothstep(0., .03, u.x) * smoothstep(1., .97, u.x);
  if (u.y < px.y * 2.) v.y = max(v.y, 0.);
  c = vec4(clamp(v, -1.5, 1.5), 0, 1);
}`;

const DIVERGENCE = `void main() {
  vec2 X = vec2(px.x, 0), Y = vec2(0, px.y);
  c = vec4(.5 * (texture(V, u + X).x - texture(V, u - X).x + texture(V, u + Y).y - texture(V, u - Y).y), 0, 0, 1);
}`;

const PRESSURE = `void main() {
  vec2 X = vec2(px.x, 0), Y = vec2(0, px.y);
  c = vec4((texture(P, u - X).x + texture(P, u + X).x + texture(P, u - Y).x + texture(P, u + Y).x - texture(D, u).x) * .25, 0, 0, 1);
}`;

const BALANCE = `void main() {
  vec2 X = vec2(px.x, 0), Y = vec2(0, px.y);
  c = vec4(texture(V, u).xy - .95 * vec2(texture(P, u + X).x - texture(P, u - X).x, texture(P, u + Y).x - texture(P, u - Y).x), 0, 1);
}`;

/** The air carries the smoke. It becomes soft and thin, and new smoke comes in at the bottom. */
const SMOKE = `uniform vec3 src;
void main() {
  vec2 q = u - texture(V, u).xy * dt / as, X = vec2(dp.x * 1.5, 0), Y = vec2(0, dp.y * 1.5);
  float soft = .25 * (texture(D, q + X).x + texture(D, q - X).x + texture(D, q + Y).x + texture(D, q - Y).x);
  float d = mix(texture(D, q).x, soft, min(.5, dt * (3. + 7. * u.y))) * exp(-dt * ${FADE} * (.6 + 1.6 * u.y));
  float g = (u.x - src.x) * as.x;
  d += dt * src.z * exp(-g * g / (src.y * src.y)) * exp(-u.y * u.y * 500.);
  c = vec4(min(d, 2.5), 0, 0, 1);
}`;

/** Draws the smoke with a smooth (cubic) enlargement, a little light from the side, and no colour steps. */
const SHOW = `
float S(vec2 q) {
  vec2 s = q / dp - .5, f = fract(s), i = floor(s);
  vec2 b0 = (1. - f) * (1. - f) * (1. - f) / 6., b3 = f * f * f / 6., b1 = (4. - 6. * f * f + 3. * f * f * f) / 6.;
  vec2 b2 = 1. - b0 - b1 - b3, g0 = b0 + b1, g1 = b2 + b3, h0 = (i - .5 + b1 / g0) * dp, h1 = (i + 1.5 + b3 / g1) * dp;
  return g0.y * (g0.x * texture(D, h0).x + g1.x * texture(D, vec2(h1.x, h0.y)).x)
    + g1.y * (g0.x * texture(D, vec2(h0.x, h1.y)).x + g1.x * texture(D, h1).x);
}
void main() {
  vec2 z = vec2(.5 + (u.x - .5) / ${ROOM}, u.y), e = vec2(-dp.x, dp.y) * 2.;
  float d = S(z), side = S(z + e) - S(z - e);
  float a = (1. - exp(-pow(max(d, 0.), 1.35) * ${DENSITY})) * ${MOST} * (1. - smoothstep(.55, 1., u.y));
  vec3 k = mix(vec3(.66, .90, 1.), vec3(.93, .99, 1.), clamp(.45 - side * 1.6, 0., 1.));
  float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
  a = max(0., a + (n - .5) / 255. * step(.004, a));
  c = vec4(k * a, a);
}`;

interface Field {
  texture: WebGLTexture;
  frame: WebGLFramebuffer;
  w: number;
  h: number;
}
interface Program {
  program: WebGLProgram;
  at: Map<string, WebGLUniformLocation>;
}
type Values = Record<string, number | number[]>;

export interface Push {
  /** Place of new smoke (0 to 1 in the room), its width and its strength. */
  source: [x: number, width: number, strength: number];
  pointer: [x: number, y: number, on: number];
  pointerMove: [x: number, y: number];
  scroll: number;
}

/** Returns `null` when the browser can not calculate the air. */
export function createAir(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", {
    alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power",
  });
  if (!gl || !(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"))) return null;

  const build = (body: string): Program => {
    const program = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, HEAD + body]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, code);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "shader");
      gl.attachShader(program, shader);
    }
    gl.bindAttribLocation(program, 0, "a");
    gl.linkProgram(program);
    const at: Program["at"] = new Map();
    for (let i = 0; i < gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS); i++) {
      const { name } = gl.getActiveUniform(program, i)!;
      at.set(name, gl.getUniformLocation(program, name)!);
    }
    return { program, at };
  };
  const move = build(MOVE);
  const push = build(PUSH);
  const divergence = build(DIVERGENCE);
  const pressure = build(PRESSURE);
  const balance = build(BALANCE);
  const smoke = build(SMOKE);
  const show = build(SHOW);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.clearColor(0, 0, 0, 0);

  const field = (w: number, h: number): Field => {
    const texture = gl.createTexture();
    const frame = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return { texture, frame, w, h };
  };
  let speed: Field[] = [];
  let dust: Field[] = [];
  let force: Field[] = [];
  let gap: Field;
  let aspect = 1;
  let known = [0, 0];

  const resize = () => {
    const [w, h] = [innerWidth, innerHeight];
    // The address bar of a phone changes the height a little: the smoke must not start again.
    if (known[0] === w && Math.abs(known[1] - h) < 130) return;
    known = [w, h];
    [...speed, ...dust, ...force, ...(gap ? [gap] : [])].forEach((f) => {
      gl.deleteTexture(f.texture);
      gl.deleteFramebuffer(f.frame);
    });
    aspect = (w / h) * ROOM;
    const cells = (short: number): [number, number] => {
      const k = w < h ? (short * 1.16) / w : short / h;
      return [Math.round(w * ROOM * k), Math.round(h * k)];
    };
    const [a, b] = cells(84);
    const [c, d] = cells(190);
    speed = [field(a, b), field(a, b)];
    force = [field(a, b), field(a, b)];
    gap = field(a, b);
    dust = [field(c, d), field(c, d)];
    const scale = Math.min(1, 620 / Math.min(w, h));
    canvas.width = w * scale;
    canvas.height = h * scale;
  };
  resize();

  const run = ({ program, at }: Program, to: Field | null, textures: Record<string, Field>, values: Values = {}) => {
    gl.useProgram(program);
    gl.bindFramebuffer(gl.FRAMEBUFFER, to?.frame ?? null);
    gl.viewport(0, 0, to?.w ?? canvas.width, to?.h ?? canvas.height);
    Object.entries(textures).forEach(([name, from], i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, from.texture);
      gl.uniform1i(at.get(name)!, i);
    });
    const all: Values = { ...values, px: [1 / speed[0].w, 1 / speed[0].h], dp: [1 / dust[0].w, 1 / dust[0].h], as: [aspect, 1] };
    for (const [name, value] of Object.entries(all)) {
      const place = at.get(name);
      if (!place) continue;
      if (typeof value === "number") gl.uniform1f(place, value);
      else if (value.length === 2) gl.uniform2fv(place, value);
      else gl.uniform3fv(place, value);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  return {
    resize,
    step(dt: number, t: number, { source, pointer, pointerMove, scroll }: Push) {
      const time = { dt, t };
      run(move, speed[1], { V: speed[0] }, time);
      speed.reverse();
      run(push, speed[1], { V: speed[0], D: dust[0] }, { ...time, m: pointer, mv: pointerMove, sc: scroll });
      speed.reverse();
      run(divergence, gap, { V: speed[0] });
      for (let i = 0; i < PRESSURE_STEPS; i++) {
        run(pressure, force[1], { P: force[0], D: gap });
        force.reverse();
      }
      run(balance, speed[1], { V: speed[0], P: force[0] });
      speed.reverse();
      run(smoke, dust[1], { V: speed[0], D: dust[0] }, { ...time, src: source });
      dust.reverse();
      run(show, null, { D: dust[0] });
    },
    /** No smoke, and the air rests. */
    clear() {
      for (const frame of [null, ...[...dust, ...speed].map((f) => f.frame)]) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
    },
  };
}
