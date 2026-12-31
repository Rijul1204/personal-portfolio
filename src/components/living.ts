/**
 * Moves small parts of a drawing and leaves each other line as it is.
 * A mask beside the picture says where: red = waves, green = light or path, blue = the order along the path.
 */
const HEAD = "precision highp float; varying vec2 u; uniform sampler2D I, M, P; uniform float t, s;";
const VERTEX = "attribute vec2 a; varying vec2 u; void main() { u = vec2(a.x * .5 + .5, .5 - a.y * .5); gl_Position = vec4(a, 0, 1); }";

const MOVES = {
  gate: `void main() {
      vec4 m = texture2D(M, u); vec2 v = u;
      v.y += m.r * .012 * sin(u.x * 95. + t * 5.2); v.x += m.r * .003 * sin(t * 3.1);
      // 10 seconds: 4 to draw the path, 5 to look at it, 1 to fade.
      vec3 c = texture2D(I, v).rgb; float k = mod(s, 10.), e = smoothstep(0., 4., k) * 1.1;
      float hide = max(smoothstep(e - .05, e + .015, m.b + .006 * sin(u.x * 90. + u.y * 160.)), smoothstep(9., 10., k));
      gl_FragColor = vec4(mix(c, texture2D(P, u).rgb, hide * smoothstep(.15, .6, m.g)), 1.);
    }`,
  machine: `void main() {
      vec4 m = texture2D(M, u); vec2 v = u;
      v.y += m.r * .013 * sin(u.x * 70. + t * 4.6); v.x += m.r * .003 * sin(t * 2.7);
      vec2 size = vec2(1672., 941.), h = vec2(885., 587.) / size, q = (u - h) * size;
      if (length(q) < 43.) { float a = t * .55 * s, C = cos(a), S = sin(a); v = h + vec2(C * q.x + S * q.y, -S * q.x + C * q.y) / size; }
      vec3 c = texture2D(I, v).rgb; float k = fract(t / 5.);
      float d = m.b - (k * 1.5 - .12), beam = exp(-d * d * (d < 0. ? 55. : 900.));
      float hit = exp(-pow((k - .02) * 9., 2.)) + exp(-pow((k - 1.02) * 9., 2.));
      vec3 off = mix(c, vec3(.17, .13, .11) + c * vec3(.42, .27, .2), .62);
      vec3 g = u.x > .36 ? mix(off, c * 1.12 + vec3(.12, .05, 0.), clamp(beam * 1.2 + .18, 0., 1.)) : c * (.93 + .2 * hit) + vec3(.07, .025, 0.) * hit;
      if ((u.x < .298 && u.y < .37) || (u.x < .272 && u.y < .455)) g = mix(vec3(.985, .89, .76), c, clamp(.25 + hit * 1.1, 0., 1.));
      gl_FragColor = vec4(mix(c, g, m.g * s), 1.);
    }`,
  boats: `void main() {
      vec4 m = texture2D(M, u); vec2 v = u; float w = m.r * s * mix(.35, 1., smoothstep(.68, .95, u.y));
      v.y += w * (.0052 * sin(t * 1.05 + u.x * 9.) + .0014 * sin(u.y * 150. - t * 1.7 + u.x * 14.));
      v.x += w * (.0022 * sin(t * .8 + u.y * 24.) + .0011 * sin(u.y * 190. + t * 2.1));
      vec3 c = texture2D(I, v).rgb; float sky = step(u.y, .655), star = .5 + .5 * sin(t * (.7 + 2.1 * m.b) + m.b * 43.);
      c = mix(c, c * (.35 + 1.35 * star), m.g * sky * s);
      float f = .5 + .28 * sin(t * 2.3 + u.x * 31.) + .22 * sin(t * 5.1 + u.x * 17.);
      c += c * vec3(.34, .24, .1) * m.g * (1. - sky) * (f - .35) * s;
      gl_FragColor = vec4(c, 1.);
    }`,
};
export type MoveName = keyof typeof MOVES;

const load = (src: string) =>
  new Promise<HTMLImageElement>((yes, no) => {
    const image = new Image();
    image.onload = () => yes(image);
    image.onerror = no;
    image.src = src;
  });

/** Draws the living picture on `canvas`, over `picture`. It works only while the reader can see it. */
export async function live(picture: HTMLImageElement, canvas: HTMLCanvasElement, name: MoveName, folder: string): Promise<() => void> {
  await picture.decode();
  const pictures = await Promise.all([
    load(picture.currentSrc), load(`${folder}/${name}-mask.png`), ...(name === "gate" ? [load(`${folder}/gate-plate.jpg`)] : []),
  ]);
  const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
  if (!gl) return () => {};
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, HEAD + MOVES[name]]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "shader");
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  pictures.forEach((image, i) => {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(gl.getUniformLocation(program, "IMP"[i]), i);
  });
  const [time, start] = [gl.getUniformLocation(program, "t"), gl.getUniformLocation(program, "s")];

  let [t, s, last, id, seen] = [0, 0, 0, 0, false];
  const draw = (now: number) => {
    id = requestAnimationFrame(draw);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t += dt;
    // The path waits for the reader. The other pictures begin softly.
    if (name !== "gate") s = Math.min(1, s + dt / 1.5);
    else if (seen) s += dt;
    const width = Math.min(1600, Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio)));
    if (canvas.width !== width) {
      canvas.width = width;
      canvas.height = Math.round((width * picture.naturalHeight) / picture.naturalWidth);
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    gl.uniform1f(time, t);
    gl.uniform1f(start, s);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const near = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(id);
    if (!entry.isIntersecting) return;
    last = performance.now();
    id = requestAnimationFrame(draw);
  }, { rootMargin: "80px" });
  const full = new IntersectionObserver(([entry]) => {
    seen ||= entry.intersectionRatio > 0.55;
  }, { threshold: [0.55, 0.6] });
  near.observe(canvas);
  full.observe(canvas);
  return () => {
    cancelAnimationFrame(id);
    near.disconnect();
    full.disconnect();
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}
