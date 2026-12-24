// Parsing a new colour string for each tile took most of a canvas frame.
// Rounding channels to steps of 4 out of 255 is invisible and lets the
// strings repeat, so the browser finds them in its cache.
const names = new Map<number, string>();
const step = (v: number) =>
  Math.min(255, Math.max(0, Math.round(v / 4) * 4)) & 255;
export function shade(r: number, g: number, b: number, alpha = 1) {
  const key =
    ((step(r) << 16) + (step(g) << 8) + step(b)) * 256 +
    Math.round(alpha * 255);
  let name = names.get(key);
  if (!name) names.set(key, (name = "#" + key.toString(16).padStart(8, "0")));
  return name;
}
export function shadeHsl(h: number, s: number, l: number, alpha = 1) {
  const spread = s * Math.min(l, 1 - l);
  const channel = (n: number) => {
    const k = (n + h / 30) % 12;
    return 255 * (l - spread * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
  };
  return shade(channel(0), channel(8), channel(4), alpha);
}
