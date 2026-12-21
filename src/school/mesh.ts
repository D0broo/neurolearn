import type { Point as P } from "../lesson/surfaces/quadrics";
import type { Scene } from "../lesson/surfaces/plot";
import { fmt } from "../laboratory/expression";
import type { Diagram } from "./course";
export type Layers = {
  grid: boolean;
  axes: boolean;
  wire: boolean;
  cut: boolean;
  measure: boolean;
};
const series = (n: number, fn: (t: number) => P) =>
  Array.from({ length: n + 1 }, (_, i) => fn(i / n));
const pi = Math.PI;
export const volumetric = new Set([
  "box",
  "pyramid",
  "section",
  "cone",
  "cylinder",
  "sphere",
  "slice",
  "diagonal",
]);
export function buildScene(
  data: Diagram,
  ratio: number,
  layers: Layers,
  lesson: number,
) {
  const {
    kind: k,
    values: [a, b, c, d, e, f],
  } = data;
  const sheets: P[][][] = [],
    guides: P[][] = [],
    marks: [P, string][] = [],
    lines: P[][] = [];
  const mark = (p: P, v: string) => marks.push([p, v]);
  const grid = (nx: number, ny: number, fn: (x: number, y: number) => P) => {
    sheets.push(
      Array.from({ length: ny + 1 }, (_, j) =>
        series(nx, (x) => fn(x, j / ny)),
      ),
    );
  };
  let size = 1,
    center = 0,
    h = 0,
    extent = 1,
    zMax = 1,
    area = 0;
  let hidden: Scene["hidden"];
  const first: P = [0, 0, 0];
  const deg = pi / 180;
  if (volumetric.has(k)) {
    const sphere = k === "sphere" || k === "slice",
      round = k === "cone" || k === "cylinder" || sphere,
      taper = k === "pyramid" || k === "cone";
    const w = round ? a : a / 2,
      l = round || taper ? w : b / 2;
    const H = sphere ? a * 2 : round || taper ? b : c;
    center = sphere ? 0 : H / 2;
    zMax = sphere ? a : H;
    h = sphere ? a * ratio : H * ratio;
    size = sphere ? a : Math.hypot(round ? w : Math.hypot(w, l), center) * 0.94;
    extent = Math.max(w, l) * 1.32;
    const scale = (z: number) =>
      sphere ? Math.sqrt(Math.max(0, 1 - (z / a) ** 2)) : taper ? 1 - z / H : 1;
    const rim = (u: number, z: number): P => {
      const q = scale(z);
      if (round)
        return [q * w * Math.cos(2 * pi * u), q * w * Math.sin(2 * pi * u), z];
      const pos = u * 4,
        side = Math.floor(pos) % 4,
        v = 2 * (pos % 1) - 1;
      return [q * w * [-1, v, 1, -v][side], q * l * [-v, -1, v, 1][side], z];
    };
    const rows = sphere ? 36 : 18,
      cols = round ? 60 : 48;
    const zAt = (v: number) => (sphere ? a * Math.sin((v - 0.5) * pi) : H * v);
    const levels = Array.from({ length: rows + 1 }, (_, i) => zAt(i / rows));
    if (layers.cut && !levels.some((z) => Math.abs(z - h) < 1e-7))
      levels.push(h);
    sheets.push(
      levels.sort((p, q) => p - q).map((z) => series(cols, (u) => rim(u, z))),
    );
    if (!sphere)
      for (const z of taper ? [0] : [0, H])
        grid(cols, 8, (u, v) => {
          const [x, y] = rim(u, z);
          return [x * v, y * v, z];
        });
    const q = scale(h);
    area = (round ? pi * w * w : 4 * w * l) * q * q;
    if (layers.cut)
      lines.push(q < 1e-8 ? [[0, 0, h]] : series(120, (u) => rim(u, h)));
    hidden = ([x, y, z], [dx, dy, dz]) => {
      if (sphere) return x * dx + y * dy + z * dz < 0;
      if ((z <= 0 && dz < 0) || (z >= H && dz > 0)) return false;
      if (round)
        return x * dx + y * dy + (taper ? (w * w * q * dz) / H : 0) < 0;
      return Math.abs(x / w) > Math.abs(y / l)
        ? Math.sign(x) * dx + (taper ? (w * dz) / H : 0) < 0
        : Math.sign(y) * dy + (taper ? (l * dz) / H : 0) < 0;
    };
    if (layers.measure) {
      if (round) {
        const r: P = [w, 0, 0],
          top: P = [0, 0, H];
        guides.push([first, r]);
        mark(r, "r = " + fmt(w, 3));
        if (!sphere) {
          guides.push([first, top]);
          mark(top, "h = " + fmt(H, 3));
          if (taper) guides.push([top, r]);
        } else if (layers.cut) guides.push([first, [0, 0, h], [w * q, 0, h]]);
      } else {
        const A: P = [-w, -l, 0],
          B: P = [w, -l, 0],
          D: P = [-w, l, 0],
          C: P = [w, l, H],
          T: P = [-w, l, H],
          U: P = [-w, -l, H];
        if (lesson === 110) {
          const V: P = [w, -l, H];
          guides.push([U, V, C, U]);
          mark(U, "A");
          mark(V, "B");
          mark(C, "C");
          mark([0, 0, H], "z = " + fmt(H, 3));
        } else if (lesson === 111 || lesson === 112) {
          guides.push([A, B], [A, D, T]);
          if (lesson === 112) guides.push([A, U, [w, -l, H]]);
          for (const [p, v] of [
            [A, "A"],
            [B, "B"],
            [D, "D"],
            [T, "D′"],
            [U, "A′"],
            [C, "C′"],
          ] as [P, string][])
            mark(p, v);
        } else {
          guides.push([B, A, D]);
          mark([0, -l, 0], "a = " + fmt(a, 3));
          if (!taper) mark([-w, 0, 0], "b = " + fmt(b, 3));
          const peak: P = taper ? [0, 0, H] : C;
          mark(peak, "h = " + fmt(H, 3));
          if (taper) guides.push([first, peak, [0, -l, 0]]);
          else guides.push([[w, l, 0], C]);
          if (k === "diagonal") guides.push([A, C]);
        }
      }
    }
  } else {
    const path = (...points: P[]) => guides.push(points);
    const line = (x: number, y: number, z = 0): P => [x, y, z];
    const ring = (r: number, angle = 360, x = 0, y = 0, z = 0) =>
      series(96, (u) => [
        x + r * Math.cos(u * angle * deg),
        y + r * Math.sin(u * angle * deg),
        z,
      ]);
    function fill(pts: P[]) {
      const mid = pts.reduce<P>(
        (v, p) => [
          v[0] + p[0] / pts.length,
          v[1] + p[1] / pts.length,
          v[2] + p[2] / pts.length,
        ],
        [0, 0, 0],
      );
      const next = [...pts, pts[0]];
      grid(pts.length > 30 ? pts.length : pts.length * 9, 9, (u, v) => {
        const i = Math.min(pts.length - 1, Math.floor(u * pts.length)),
          t = u * pts.length - i;
        return mid.map(
          (m, j) =>
            m * (1 - v) + v * ((1 - t) * next[i][j] + t * next[i + 1][j]),
        ) as P;
      });
      lines.push(next);
    }
    const tri = (x: number, y: number, z: number) =>
      fill([
        [0, 0, 0],
        [x, 0, 0],
        [y, z, 0],
      ]);
    switch (k) {
      case "vectors3":
        path(first, [a, b, c]);
        path(first, [d, e, f]);
        mark([a, b, c], "a");
        mark([d, e, f], "b");
        break;
      case "vector":
        path([a, b, 0], [c, d, 0]);
        mark([a, b, 0], "A");
        mark([c, d, 0], "B");
        break;
      case "vectors":
        path(first, [a, b, 0]);
        path(first, [c, d, 0]);
        mark([a, b, 0], "a");
        mark([c, d, 0], "b");
        break;
      case "orbit":
        fill(ring(c, 360, a, b));
        path([a, b, 0], [a + c, b, 0]);
        break;
      case "sector":
      case "circle": {
        const r = k === "sector" ? (b ?? 6) : a,
          angle = k === "sector" ? a : b;
        fill([first, ...ring(r, angle)]);
        path(first, [r, 0, 0]);
        break;
      }
      case "rect":
      case "trap": {
        const h = k === "rect" ? b : c,
          w = k === "rect" ? a : b,
          skew = lesson === 69 ? d : 0;
        fill([
          [-a / 2, -h / 2, 0],
          [a / 2, -h / 2, 0],
          [w / 2 + skew, h / 2, 0],
          [-w / 2 + skew, h / 2, 0],
        ]);
        break;
      }
      case "polygon":
        fill(
          series(a, (u) => [
            (Math.cos(2 * pi * u) * b) / (2 * Math.sin(pi / a)),
            (Math.sin(2 * pi * u) * b) / (2 * Math.sin(pi / a)),
            0,
          ]).slice(0, -1),
        );
        break;
      case "rhombus":
        fill([
          [a / 2, 0, 0],
          [0, b / 2, 0],
          [-a / 2, 0, 0],
          [0, -b / 2, 0],
        ]);
        path([-a / 2, 0, 0], [a / 2, 0, 0]);
        path([0, b / 2, 0], [0, -b / 2, 0]);
        break;
      case "right":
      case "twins":
      case "similar": {
        const x = k === "similar" ? 3 * a : a,
          y = k === "similar" ? 4 * a : b;
        if (lesson === 114 || lesson === 115)
          fill([
            [0, 0, 0],
            [x, 0, 0],
            [x, 0, y],
          ]);
        else {
          tri(x, 0, y);
          if (k !== "right") {
            const r = k === "similar" ? 1 / a : 1;
            fill([
              [-x * 0.1, 0, 0],
              [-x * 0.1 - x * r, 0, 0],
              [-x * 0.1, y * r, 0],
            ]);
          }
        }
        break;
      }
      case "sas":
        tri(a, b * Math.cos(c * deg), b * Math.sin(c * deg));
        break;
      case "angles": {
        const len = (6 * Math.sin(b * deg)) / Math.sin((a + b) * deg);
        tri(6, len * Math.cos(a * deg), len * Math.sin(a * deg));
        break;
      }
      case "angle": {
        const p = (v: number) =>
          line(
            5 * Math.cos(v * deg),
            lesson === 116 ? 0 : 5 * Math.sin(v * deg),
            lesson === 116 ? 5 * Math.sin(v * deg) : 0,
          );
        path(p(0), first, p(b));
        path(first, p(a));
        lines.push(series(32, (u) => p(a * u).map((v) => v * 0.4) as P));
        break;
      }
      case "transversal":
      case "parallel": {
        const l = k === "parallel" ? a : -1,
          r = k === "parallel" ? b : 1;
        path([-5, l, 0], [5, l, 0]);
        path([-5, r, 0], [5, r, 0]);
        if (k === "transversal") {
          const slope = 1.3 / Math.tan(a * deg);
          path([-slope, -1.3, 0], [slope, 1.3, 0]);
        }
        break;
      }
      case "inscribed":
      case "tangent": {
        lines.push(ring(3));
        if (k === "tangent")
          path(first, [3, 0, 0], [3, 3 / Math.tan(a * deg), 0], first);
        else
          path(
            [3, 0, 0],
            [
              3 * Math.cos((a / 2 + 180) * deg),
              3 * Math.sin((a / 2 + 180) * deg),
              0,
            ],
            [3 * Math.cos(a * deg), 3 * Math.sin(a * deg), 0],
            first,
            [3, 0, 0],
          );
        break;
      }
      case "segment":
      case "interval":
        path([a, 0, 0], [b, 0, 0]);
        mark([a, 0, 0], String(a));
        mark([b, 0, 0], String(b));
        if (c != null) mark([c, 0, 0], String(c));
        break;
      default:
        path(first, [a, b ?? 0, 0]);
    }
    size = Math.max(
      1,
      ...[...guides, ...lines].flat().map(([x, y, z]) => Math.hypot(x, y, z)),
    );
    extent = size;
    zMax = size;
  }
  const scene: Scene = {
    kind: "school",
    mesh: { sheets, lines, size, center, zMax, extent },
    h,
    hidden,
    marks: layers.measure ? marks : [],
    guides,
    ...layers,
  };
  return { scene, area };
}
