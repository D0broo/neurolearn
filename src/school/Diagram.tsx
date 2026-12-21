import type { Diagram } from "./course";
import { Plot } from "./Plot";
import { Solid, spatial } from "./Solid";

const series = (n: number) => Array.from({ length: n }, (_, i) => i);
const rad = (d: number) => (Math.PI * d) / 180;
const point = (degrees: number, r = 117) => [
  280 + r * Math.cos(rad(degrees)),
  169 - r * Math.sin(rad(degrees)),
];
function Shape({
  data,
  rotation,
  pitch = 26,
}: {
  data: Diagram;
  pitch?: number;
  rotation: number;
}) {
  const {
    kind: k,
    values: [a, b, c, d],
  } = data;
  if (spatial.has(k))
    return <Solid pitch={pitch} {...data} rotation={rotation} />;
  switch (k) {
    case "sum":
    case "fraction": {
      const total = k === "sum" ? a + b : b,
        cols =
          total <= 11 ? total : total % 10 === 0 ? 10 : Math.ceil(total / 3),
        rows = Math.ceil(total / cols);
      const size = Math.min(440 / cols, 222 / rows, 72);
      return (
        <g
          transform={
            "translate(" +
            (280 - (cols * size) / 2) +
            " " +
            (156 - (rows * size) / 2) +
            ")"
          }
        >
          {series(total).map((i) => (
            <rect
              key={i}
              x={(i % cols) * size}
              y={Math.floor(i / cols) * size}
              width={size - 3}
              height={size - 3}
              rx={2}
              className={
                i < a ? "tile" : k === "sum" ? "extraTile" : "gridLine"
              }
            />
          ))}
          <text x={(cols * size) / 2} y={rows * size + 31}>
            {a}
            {k === "sum" ? " + " : " / "}
            {b}
          </text>
        </g>
      );
    }
    case "segment":
    case "ray":
    case "interval": {
      const left = k === "ray" ? 0 : a,
        right = k === "ray" ? a + 3 : b;
      const X = (x: number) => 105 + (350 * (x - left)) / (right - left || 1);
      const points =
        k === "ray"
          ? [a]
          : c !== undefined && k === "segment"
            ? [a, c, b]
            : [a, b];
      return (
        <>
          <path className="axes" d="M40 172H520" markerEnd="url(#mathArrow)" />
          <path
            className="heavy"
            d={"M" + X(a) + " 172H" + (k === "ray" ? 507 : X(b))}
          />
          {points.map((v, i) => (
            <g key={i}>
              <circle
                cx={X(v)}
                cy="172"
                r={7}
                className={k === "segment" || (!i && c) ? "dot" : "empty"}
              />
              <text x={X(v)} y={208}>
                {v}
              </text>
            </g>
          ))}
          {k === "segment" && (
            <text x="280" y="130">
              {b - a}
            </text>
          )}
        </>
      );
    }
    case "angle":
    case "circle":
    case "unit":
    case "inscribed":
    case "polygon": {
      const r = k === "circle" ? Math.min(130, 55 + a * 7) : 114;
      if (k === "polygon")
        return (
          <>
            <polygon
              className="wash"
              points={series(a)
                .map((i) => point(90 + (i * 360) / a, r).join(","))
                .join(" ")}
            />
            <text x="280" y="174">
              {a} × {b}
            </text>
          </>
        );
      if (k === "angle")
        return (
          <>
            <path d={"M" + point(0, 144) + "L280 169L" + point(b, 144)} />
            <path
              className="wash"
              d={
                "M280 169L" +
                point(0, 99) +
                "A99 99 0 0 0 " +
                point(a, 99) +
                "Z"
              }
            />
            <path className="contrast" d={"M280 169L" + point(a, 149)} />
            <text x={point(a / 2, 142)[0]} y={point(a / 2, 142)[1] + 7}>
              {a}°
            </text>
            <text x={point((a + b) / 2, 128)[0]} y={point((a + b) / 2, 128)[1]}>
              ?
            </text>
          </>
        );
      return (
        <>
          <circle className="wash" cx="280" cy="169" r={r} />
          <path d={"M280 169L" + point(0, r)} />
          {k === "circle" ? (
            <text x="280" y="195">
              r = {a}
            </text>
          ) : (
            <>
              <path d={"M280 169L" + point(a, r)} className="contrast" />
              <circle
                className="dot"
                cx={point(a, r)[0]}
                cy={point(a, r)[1]}
                r={5}
              />
              {k === "unit" ? (
                <>
                  <path className="axes" d="M280 20V320M110 169H450" />
                  <path
                    className="guide"
                    d={"M280 " + point(a, r)[1] + "H" + point(a, r)[0] + "V169"}
                  />
                </>
              ) : (
                <path
                  d={
                    "M" + point(0, r) + "L" + point(250, r) + "L" + point(a, r)
                  }
                />
              )}
              <text x={point(a, 142)[0]} y={point(a, 142)[1] + 5}>
                {a}°
              </text>
            </>
          )}
          <circle className="dot" cx="280" cy="169" r={4} />
        </>
      );
    }
    case "transversal": {
      const dx = 88 / Math.tan(rad(a)),
        h = Math.min(140, 216 * Math.abs(Math.tan(rad(a))));
      return (
        <>
          <path d="M34 126H526M34 214H526" />
          <path
            className="contrast"
            d={
              "M" +
              (280 - h / Math.tan(rad(a))) +
              " " +
              (170 + h) +
              "L" +
              (280 + h / Math.tan(rad(a))) +
              " " +
              (170 - h)
            }
          />
          <text x={280 - dx / 2 + 45} y="201">
            {a}°
          </text>
          <text x={280 + dx / 2 + 20} y="153">
            ?
          </text>
        </>
      );
    }
    case "sector":
      return (
        <>
          <circle className="guide" cx="280" cy="169" r="118" />
          <path
            className="wash"
            d={"M280 169H398 A118 118 0 0 0 " + point(a, 118) + "Z"}
          />
          <text x="280" y="205">
            {a}°
          </text>
        </>
      );
    case "rhombus": {
      const s = 217 / Math.max(a, b),
        w = (a * s) / 2,
        h = (b * s) / 2;
      return (
        <g transform="translate(280 170)">
          <polygon
            className="wash"
            points={[
              [w, 0],
              [0, h],
              [-w, 0],
              [0, -h],
            ].join(" ")}
          />
          <path
            className="contrast"
            d={"M" + -w + " 0H" + w + "M0 " + -h + "V" + h}
          />
          <text x={w + 21} y="6">
            {a}
          </text>
          <text x="0" y={-h - 12}>
            {b}
          </text>
        </g>
      );
    }
    case "trap":
    case "rect": {
      const w = a,
        h = k === "rect" ? b : c,
        t = k === "rect" ? a : b,
        offset = d ?? 0,
        s = Math.min(394 / Math.max(w, t + offset), 224 / h);
      return (
        <g
          transform={
            "translate(" +
            (280 - (s * Math.max(w, t + offset)) / 2) +
            " " +
            (166 + (h * s) / 2) +
            ")"
          }
        >
          <polygon
            points={[
              [0, 0],
              [w * s, 0],
              [(t + offset) * s, -h * s],
              [offset * s, -h * s],
            ].join(" ")}
            className="wash"
          />
          {k === "rect" ? (
            <>
              {series(w).map((i) => (
                <path
                  key={i}
                  d={"M" + i * s + " 0V" + -h * s}
                  className="gridLine"
                />
              ))}
              {series(h).map((i) => (
                <path
                  key={i}
                  d={"M0 " + -i * s + "H" + w * s}
                  className="gridLine"
                />
              ))}
            </>
          ) : (
            <>
              <path
                d={
                  "M" +
                  (offset * s) / 2 +
                  " " +
                  (-h * s) / 2 +
                  "h" +
                  ((w + t) * s) / 2
                }
                className="contrast"
              />
              <text x={(t / 2 + offset) * s} y={-h * s - 13}>
                {t}
              </text>
            </>
          )}
          <text x={(w * s) / 2} y="28">
            {w}
          </text>
          <text x={-21} y={(-h * s) / 2}>
            {h}
          </text>
        </g>
      );
    }
    case "right":
    case "sas":
    case "angles":
    case "twins":
    case "similar":
    case "tangent": {
      const pair = k === "twins" || k === "similar",
        angles = k === "angles",
        tangent = k === "tangent";
      const w = angles ? 1 : tangent ? 1 : k === "similar" ? 3 : a;
      const x = angles
        ? (Math.cos(rad(a)) * Math.sin(rad(b))) / Math.sin(rad(a + b))
        : k === "sas"
          ? b * Math.cos(rad(c))
          : 0;
      const y = angles
        ? (Math.sin(rad(a)) * Math.sin(rad(b))) / Math.sin(rad(a + b))
        : k === "sas"
          ? b * Math.sin(rad(c))
          : tangent
            ? Math.tan(rad(a))
            : k === "similar"
              ? 4
              : b;
      const s = Math.min(
        (pair ? 182 : tangent ? 236 : 384) / Math.max(x, w),
        (tangent ? 114 : 214) / y,
      );
      const triangle = (scale: number, cx: number) => {
        const L = scale * w,
          H = scale * y;
        return (
          <g
            transform={
              "translate(" +
              (cx - L / 2) +
              " " +
              (tangent ? 286 : 165 + H / 2) +
              ")"
            }
          >
            {tangent && <circle cx={0} cy={-H} r={H} />}
            <polygon
              className="wash"
              points={"0,0 " + L + ",0 " + x * scale + "," + -H}
            />
            {angles ? (
              <>
                <text x={-18} y="24">
                  {a}°
                </text>
                <text x={L + 18} y="24">
                  {b}°
                </text>
                <text x={x * scale} y={-H - 12}>
                  ?
                </text>
              </>
            ) : tangent ? (
              <>
                <text x={-13} y={-H}>
                  O
                </text>
                <text y="22">T</text>
                <text x={L} y="22">
                  A
                </text>
              </>
            ) : (
              <>
                <text x={L / 2} y="26">
                  {k === "similar"
                    ? Math.round(((w * scale) / s) * a)
                    : +w.toFixed(2)}
                </text>
                <text x={(x * scale) / 2 - 28} y={-H / 2}>
                  {k === "sas"
                    ? b
                    : k === "similar"
                      ? Math.round(((y * scale) / s) * a)
                      : +y.toFixed(2)}
                </text>
              </>
            )}
          </g>
        );
      };
      return pair ? (
        <>
          {triangle(k === "similar" ? s / a : s, 160)}
          {triangle(s, 393)}
        </>
      ) : (
        triangle(s, 280)
      );
    }
    case "bars":
    case "sequence": {
      const bars =
        k === "bars"
          ? [a, b, c]
          : series(c).map((i) => (d ? a * b ** i : a + b * i));
      const size = 412 / bars.length;
      return (
        <>
          <path className="axes" d="M54 287H506" />
          {bars.map((v, i) => {
            const height = (203 * v) / Math.max(...bars),
              x = 74 + size * (i + 0.5);
            return (
              <g key={i}>
                <rect
                  x={x - size * 0.34}
                  y={287 - height}
                  width={size * 0.68}
                  height={height}
                  className="tile"
                />
                <text x={x} y={273 - height}>
                  {v}
                </text>
                <text x={x} y={309}>
                  {i + 1}
                </text>
              </g>
            );
          })}
        </>
      );
    }
    case "pairs":
    case "factorial": {
      const pts = series(a).map((i) => point(90 + (360 * i) / a, 119));
      return (
        <>
          {pts.map(([x, y], i) => (
            <g key={i}>
              {k === "pairs" &&
                pts
                  .slice(i + 1)
                  .map(([u, v], j) => (
                    <path
                      className="guide"
                      key={j}
                      d={"M" + x + " " + y + "L" + u + " " + v}
                    />
                  ))}
              <circle cx={x} cy={y} r={14} className="empty" />
              <text x={x} y={y + 5}>
                {i + 1}
              </text>
            </g>
          ))}
          {k === "factorial" && (
            <text x="280" y="170">
              {series(a)
                .map((i) => a - i)
                .join(" × ")}
            </text>
          )}
        </>
      );
    }
    default:
      return <Plot {...data} />;
  }
}
export function Drawing({
  data,
  rotation,
  pitch = 26,
  title,
}: {
  data: Diagram;
  pitch?: number;
  rotation: number;
  title: string;
}) {
  return (
    <svg
      viewBox="0 0 560 340"
      className="schoolFigure"
      role="img"
      aria-label={title}
    >
      <defs>
        <marker
          id="mathArrow"
          markerWidth="7"
          markerHeight="7"
          refX="5.5"
          refY="3"
          orient="auto"
        >
          <path d="M0 0L6 3L0 6Z" fill="currentColor" stroke="none" />
        </marker>
      </defs>
      <Shape pitch={pitch} data={data} rotation={rotation} />
    </svg>
  );
}
