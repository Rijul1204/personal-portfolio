let made = 0;

/**
 * Bends what is behind a glass element at its edges, like a real lens.
 * Only Chromium can use an SVG filter in `backdrop-filter`. Other browsers keep the soft blur of the stylesheet.
 */
export function addLens(glass: HTMLElement): () => void {
  if (!/Chrome\//.test(navigator.userAgent)) return () => {};
  const id = `lens-${++made}`;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.style.position = "absolute";
  document.body.append(svg);

  const draw = () => {
    const { offsetWidth: w, offsetHeight: h } = glass;
    if (!w || !h) return;
    svg.innerHTML = `<filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${bendMap(w, h, parseFloat(getComputedStyle(glass).borderTopLeftRadius))}" x="0" y="0" width="${w}" height="${h}" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="46" xChannelSelector="R" yChannelSelector="G"/></filter>`;
    glass.style.setProperty("--lens", `url(#${id})`);
  };
  const size = new ResizeObserver(draw);
  size.observe(glass);
  return () => {
    size.disconnect();
    svg.remove();
    glass.style.removeProperty("--lens");
  };
}

/** A picture that says how far each pixel moves: red is left or right, green is up or down, 128 stays. */
function bendMap(w: number, h: number, corner: number): string {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  const map = ctx.createImageData(w, h);
  const r = Math.min(h / 2, corner);
  const edge = Math.min(18, h * 0.34);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const px = x - w / 2;
      const py = y - h / 2;
      const qx = Math.abs(px) - w / 2 + r;
      const qy = Math.abs(py) - h / 2 + r;
      const out = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
      const depth = out + Math.min(Math.max(qx, qy), 0) - r;
      const nx = out > 0 ? (Math.max(qx, 0) / out) * Math.sign(px) : qx > qy ? Math.sign(px) : 0;
      const ny = out > 0 ? (Math.max(qy, 0) / out) * Math.sign(py) : qx > qy ? 0 : Math.sign(py);
      const bend = depth > -edge ? (1 + depth / edge) ** 2 : 0;
      map.data.set([128 - nx * bend * 127, 128 - ny * bend * 127, 128, 255], (y * w + x) * 4);
    }
  ctx.putImageData(map, 0, 0);
  return canvas.toDataURL();
}
