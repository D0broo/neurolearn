import type { Diagram } from "./course";
type Point = [number, number, number];
const ring = Array.from({ length: 73 }, (_, i) => (i * Math.PI) / 36);
export const spatial = new Set([
  "box",
  "section",
  "diagonal",
  "vectors3",
  "cylinder",
  "cone",
  "pyramid",
  "sphere",
  "slice",
]);
export function Solid({
  kind: k,
  values: [a, b, c, x, y, z],
  rotation,
  pitch,
}: Diagram & { rotation: number; pitch: number }) {
  const vector = k === "vectors3",
    round = k === "cylinder" || k === "cone",
    ball = k === "sphere" || k === "slice",
    pyramid = k === "pyramid";
  const w = round || ball ? a * 2 : a,
    depth = round || ball || pyramid ? w : b,
    h = ball ? w : round || pyramid ? b : c;
  const angle = (pitch * Math.PI) / 180;
  const unit = vector
    ? 97 / Math.max(a, 3)
    : ball
      ? 109 / a
      : Math.min(
          420 / Math.hypot(w, depth),
          243 /
            (h * Math.cos(angle) +
              Math.abs(Math.sin(angle)) * Math.hypot(w, depth)),
        );
  const phi = (rotation * Math.PI) / 180,
    cs = Math.cos(phi),
    sn = Math.sin(phi);
  const project = ([i, j, l]: Point) => {
    const u = i - (vector ? 0 : w / 2),
      v = j - (vector ? 0 : depth / 2);
    return [
      280 + unit * (cs * u - sn * v),
      (vector ? 212 : 166) +
        unit *
          ((sn * u + cs * v) * Math.sin(angle) -
            (l - (vector ? 0 : h / 2)) * Math.cos(angle)),
    ];
  };
  const shape = (p: Point[]) => p.map((v) => project(v).join(",")).join(" ");
  const edge = (start: Point, end: Point, style = "", arrow = false) => (
    <polyline
      points={shape([start, end])}
      className={style}
      markerEnd={arrow ? "url(#mathArrow)" : undefined}
    />
  );
  const label = (at: Point, text: string, dx = 0, dy = -11) => {
    const [x, y] = project(at);
    return (
      <text x={x + dx} y={y + dy}>
        {text}
      </text>
    );
  };
  if (vector)
    return (
      <>
        {edge([0, 0, 0], [a, b, c], "", true)}
        {edge([0, 0, 0], [x, y, z], "contrast", true)}
        {label([a, b, c], "a")}
        {label([x, y, z], "b")}
        {(
          [
            [a + 1, 0, 0],
            [0, 4, 0],
            [0, 0, 3],
          ] as Point[]
        ).map((p, i) => (
          <g key={i}>
            {edge([0, 0, 0], p, "guide")}
            {label(p, "xyz"[i])}
          </g>
        ))}
      </>
    );
  const center: Point = [w / 2, depth / 2, 0],
    top: Point = [w / 2, depth / 2, h];
  const circle = (level: number, r: number): Point[] =>
    ring.map((t) => [
      w / 2 + r * Math.cos(t),
      depth / 2 + r * Math.sin(t),
      level,
    ]);
  if (ball)
    return (
      <>
        <circle cx={280} cy={166} r={unit * a} className="wash" />
        {[-0.6, 0, 0.6].map((s) => (
          <polygon
            key={s}
            className={s ? "guide" : ""}
            points={shape(circle(a * (1 + s), a * Math.sqrt(1 - s * s)))}
          />
        ))}
        {[0, Math.PI / 2].map((t) => (
          <polygon
            key={t}
            className="guide"
            points={shape(
              ring.map((p) => [
                a + a * Math.cos(t) * Math.cos(p),
                a + a * Math.sin(t) * Math.cos(p),
                a + a * Math.sin(p),
              ]),
            )}
          />
        ))}
        {k === "slice" && (
          <>
            <polygon
              className="slice"
              points={shape(circle(a + b, Math.sqrt(a * a - b * b)))}
            />
            {edge([a, a, a], [a, a, a + b], "contrast")}
            {edge(
              [a, a, a + b],
              [a + Math.sqrt(a * a - b * b), a, a + b],
              "contrast",
            )}
          </>
        )}
        {edge([a, a, a], [a * 2, a, a], "contrast")}
        {label([a * 2, a, a], (k === "slice" ? "R" : "r") + " = " + a)}
      </>
    );
  if (round) {
    const base = circle(0, a),
      cone = k === "cone";
    return (
      <>
        <polygon points={shape(base)} className="wash" />
        {!cone && <polygon points={shape(circle(h, a))} className="wash" />}
        {base
          .filter((_, i) => i % 6 === 0 && i < 72)
          .map((p, i) => (
            <g key={i}>
              {edge(p, cone ? top : [p[0], p[1], h], i % 3 ? "guide" : "")}
            </g>
          ))}
        {edge(center, top, "contrast")}
        {edge(center, base[0], "contrast")}
        {label(base[0], "r = " + a, 0, 23)}
        {label(top, "h = " + h)}
      </>
    );
  }
  const corners = (l: number): Point[] => [
    [0, 0, l],
    [w, 0, l],
    [w, depth, l],
    [0, depth, l],
  ];
  const base = corners(0),
    roof = corners(h);
  return (
    <>
      <polygon points={shape(base)} className="wash" />
      {!pyramid && <polygon points={shape(roof)} className="wash" />}
      {base.map((p, i) => (
        <g key={i}>
          {edge(p, pyramid ? top : roof[i])}
          {label(p, "ABCD"[i], 0, 19)}
          {!pyramid && label(roof[i], "ABCD"[i] + "′")}
        </g>
      ))}
      {pyramid && (
        <>
          {edge(center, top, "guide")}
          {edge([w / 2, 0, 0], top, "contrast")}
          {label(top, "S")}
        </>
      )}
      <text x="280" y="333">
        {pyramid
          ? "a = " + a + "   h = " + Number(b.toFixed(2))
          : a + " × " + b + " × " + c}
      </text>
      {k === "section" && (
        <polygon className="slice" points={shape(corners(h / 2))} />
      )}
      {k === "diagonal" && (
        <>
          {edge(base[0], roof[2], "contrast")}
          {edge(base[0], base[2], "guide")}
        </>
      )}
    </>
  );
}
