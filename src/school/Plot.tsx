import type { Diagram } from "./course";
import { Fragment } from "react";

const range = (low: number, high: number, count = 120) =>
  Array.from({ length: count + 1 }, (_, i) => low + (i * (high - low)) / count);
const format = (x: number) => String(Number(x.toPrecision(4)));
type Point = [number, number];

export function Plot({
  kind: k,
  values: [a, b = 0, c = 0, d = 0, e = 0],
}: Diagram) {
  let x0 = -2,
    x1 = 10,
    y0 = -2,
    y1 = 10;
  let at: Point | undefined,
    hole = false,
    area = false,
    positive = false;
  let curves: Array<(x: number) => number> = [];
  let arrows: Point[][] = [];
  let circle: Point[] = [];
  const parabola = (x: number) => a * x * x + b * x + c;
  const point = (x: number, y: number) => {
    at = [x, y];
  };
  const fit = (...points: Point[]) => {
    const xs = points.map((p) => p[0]),
      ys = points.map((p) => p[1]);
    x0 = Math.min(0, ...xs);
    x1 = Math.max(1, ...xs);
    y0 = Math.min(0, ...ys);
    y1 = Math.max(1, ...ys);
    const dx = (x1 - x0) * 0.18,
      dy = (y1 - y0) * 0.2;
    x0 -= dx;
    x1 += dx;
    y0 -= dy;
    y1 += dy;
  };
  const equal = () => {
    const dx = x1 - x0,
      dy = y1 - y0;
    const s = Math.max(dx / 460, dy / 266);
    x0 -= (460 * s - dx) / 2;
    x1 = x0 + 460 * s;
    y0 -= (266 * s - dy) / 2;
    y1 = y0 + 266 * s;
  };
  switch (k) {
    case "line":
    case "lines":
    case "hole": {
      const x = k === "lines" ? e : c,
        y = a * x + b;
      fit([x, y], [0, b], [x * 1.25, a * x * 1.25 + b]);
      if (k === "lines") {
        fit([x, y], [0, b], [0, d], [1.45 * x, a * 1.45 * x + b]);
        curves.push((x) => c * x + d);
      }
      curves.unshift((x) => a * x + b);
      point(x, y);
      hole = k === "hole";
      break;
    }
    case "poly": {
      const h = -b / (2 * a),
        v = parabola(h),
        r = Math.max(2, Math.abs(h) * 1.18, Math.sqrt(Math.abs(v / a)) * 1.3);
      fit([h - r, parabola(h - r)], [h + r, v]);
      point(h, v);
      curves = [parabola];
      break;
    }
    case "vector":
    case "vectors": {
      arrows =
        k === "vectors"
          ? [
              [
                [0, 0],
                [a, b],
              ],
              [
                [0, 0],
                [c, d],
              ],
            ]
          : [
              [
                [a, b],
                [c, d],
              ],
            ];
      fit([a, b], [c, d]);
      equal();
      point(c, d);
      break;
    }
    case "orbit":
      fit([a - c, b - c], [a + c, b + c]);
      equal();
      circle = range(0, Math.PI * 2).map((t) => [
        a + c * Math.cos(t),
        b + c * Math.sin(t),
      ]);
      point(a, b);
      break;
    case "parallel":
      fit([8, b], [0, a]);
      curves = [() => a, () => b];
      arrows = [
        [
          [4, a],
          [4, b],
        ],
      ];
      break;
    case "inverse":
      fit([b, a / b], [1, a], [b * 1.4, 0]);
      curves = [(x) => (x > 0 ? a / x : NaN)];
      point(b, a / b);
      break;
    case "intersection":
      fit([a, a * a], [1.2 * a, 1.44 * a * a]);
      point(a, a * a);
      curves = [(x) => x * x, (x) => a * x];
      break;
    case "double":
      x0 = -0.6;
      x1 = Math.PI * 2;
      y0 = -1.22 * a;
      y1 = 1.22 * a;
      curves = [(x) => a * Math.sin(2 * x)];
      break;
    case "product":
      fit([-a, (-a * a) / 4], [a, 2 * a * a]);
      curves = [(x) => x * (x + a), (x) => 2 * x + a];
      break;
    case "absolute":
      fit([a - 3, 3], [a + 3, 3]);
      curves = [(x) => Math.abs(x - a), () => 2];
      break;
    case "hyperbola":
      fit([a / 2 + b, 2], [b + 1, a], [b - 1, -a]);
      curves = [(x) => a / (x - b)];
      point(a / 2 + b, 2);
      break;
    case "exp": {
      const y = a ** b;
      fit([b, y], [0, Math.min(1, y * 2)]);
      curves = [(x) => a ** x];
      point(b, y);
      break;
    }
    case "log": {
      const x = a ** b + c;
      fit([x, b], [c, -1]);
      point(x, b);
      curves = [(u) => Math.log(u - c) / Math.log(a)];
      break;
    }
    case "sqrt":
    case "radical": {
      const h = k === "sqrt" ? 0 : 1,
        x = k === "sqrt" ? a : a * a - 1,
        y = Math.sqrt(x + h);
      fit([-h, 0], [x, y]);
      point(x, y);
      curves = [(x) => Math.sqrt(x + h)];
      break;
    }
    case "power":
      fit([b, b ** a]);
      point(b, b ** a);
      curves = [(x) => x ** a];
      break;
    case "tangentLine":
      fit([a * 1.35, (a * 1.35) ** 2], [0, -0.2 * a * a]);
      point(a, a * a);
      curves = [(x) => x * x, (x) => 2 * a * x - a * a];
      break;
    case "area":
      fit([a, 2 * a]);
      point(a, 2 * a);
      curves = [(x) => 2 * x];
      area = true;
      break;
    case "sine":
      x0 = -0.4;
      x1 = Math.PI * 2;
      y0 = -1.45;
      y1 = 1.45;
      curves = [(x) => Math.sin(x * a)];
      positive = !!b;
      break;
    default:
      throw Error("Unsupported plot " + k);
  }
  const X = (x: number) => 50 + (460 * (x - x0)) / (x1 - x0),
    Y = (y: number) => 304 - (266 * (y - y0)) / (y1 - y0);
  const path = (points: Point[]) =>
    points.map(([x, y]) => X(x) + "," + Y(y)).join(" ");
  function curve(fn: (x: number) => number) {
    let pen = false;
    return range(x0, x1, 420)
      .map((x) => {
        const y = fn(x);
        if (!Number.isFinite(y) || y < y0 - 0.01 || y > y1 + 0.01) {
          pen = false;
          return "";
        }
        const cmd = pen ? "L" : "M";
        pen = true;
        return cmd + X(x) + " " + Y(y);
      })
      .join(" ");
  }
  const grid = (min: number, max: number) => {
    const raw = (max - min) / 6,
      scale = 10 ** Math.floor(Math.log10(raw)),
      step =
        (raw / scale > 5 ? 10 : raw / scale > 2 ? 5 : raw / scale > 1 ? 2 : 1) *
        scale;
    return Array.from(
      { length: 10 },
      (_, j) => (Math.ceil(min / step) + j) * step,
    ).filter((x) => x <= max && x !== 0);
  };
  return (
    <>
      {grid(x0, x1).map((x) => (
        <g key={x}>
          <path d={"M" + X(x) + " 38V304"} className="gridLine" />
          <text x={X(x)} y={326}>
            {format(x)}
          </text>
        </g>
      ))}
      {grid(y0, y1).map((y) => (
        <g key={y}>
          <path d={"M50 " + Y(y) + "H510"} className="gridLine" />
          <text x={26} y={Y(y) + 4}>
            {format(y)}
          </text>
        </g>
      ))}
      <path d={"M50 " + Y(0) + "H515M" + X(0) + " 308V32"} className="axes" />
      <text x="530" y={Y(0) + 5}>
        x
      </text>
      <text x={X(0)} y="20">
        y
      </text>
      {k === "intersection" && !!b && (
        <polygon
          className="wash"
          points={path(range(0, a).map((x) => [x, x * x]))}
        />
      )}
      {area && (
        <polygon
          className="wash"
          points={path([
            [0, 0],
            [a, 0],
            [a, 2 * a],
          ])}
        />
      )}
      {positive &&
        range(0, a - 1, a - 1).map((i) => (
          <polygon
            key={i}
            className="wash"
            points={path(
              range(0, Math.PI).map((x) => [
                (x + 2 * i * Math.PI) / a,
                Math.sin(x),
              ]),
            )}
          />
        ))}
      {circle.length > 0 && <polygon points={path(circle)} className="wash" />}
      {curves.map((fn, i) => (
        <path key={i} className={i ? "contrast" : ""} d={curve(fn)} />
      ))}
      {k === "sine" &&
        range(0, 2 * a, 2 * a).map((i) => (
          <circle
            key={i}
            cx={X((i * Math.PI) / a)}
            cy={Y(0)}
            r="4"
            className={positive ? "empty" : "dot"}
          />
        ))}
      {arrows.map((p, i) => (
        <Fragment key={i}>
          <polyline
            points={path(p)}
            className={i ? "contrast" : ""}
            markerEnd="url(#mathArrow)"
          />
          <circle cx={X(p[0][0])} cy={Y(p[0][1])} r={4} className="dot" />
        </Fragment>
      ))}
      {at && (
        <g transform={"translate(" + X(at[0]) + " " + Y(at[1]) + ")"}>
          <path
            d={"M0 0H" + (X(0) - X(at[0])) + "M0 0V" + (Y(0) - Y(at[1]))}
            className="guide"
          />
          <circle r={6} className={hole ? "empty" : "dot"} />
          <text
            x={Math.max(105 - X(at[0]), Math.min(0, 460 - X(at[0])))}
            y={Y(at[1]) < 70 ? 28 : -16}
          >
            ({format(at[0])}, {format(at[1])})
          </text>
        </g>
      )}
    </>
  );
}
