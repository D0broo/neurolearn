import { useState } from "react";
import { useApp } from "../app/model";
import { labels } from "./labels";
import type { Quad } from "./records";

const round = (v: number) => Number(v.toFixed(2));

export function Quadrilateral({ shape }: { shape: Quad }) {
  const l = labels(useApp((s) => s.lang));
  const right = shape === "rectangle" || shape === "square";
  const equal = shape === "rhombus" || shape === "square";
  const [value, set] = useState(right ? 5 : 65);
  const side = right ? value : 6;
  const base = equal ? side : 9;
  const angle = right ? 90 : value;
  const radians = (angle * Math.PI) / 180;
  const dx = side * Math.cos(radians),
    height = side * Math.sin(radians);
  const [ox, oy] = [160, 78];
  const vertex = (x: number, y: number) => [ox + 14 * x, oy - 14 * y];
  const A = vertex(-(base + dx) / 2, -height / 2),
    B = vertex((dx - base) / 2, height / 2);
  const C = vertex((base + dx) / 2, height / 2),
    D = vertex((base - dx) / 2, -height / 2);
  const ac = Math.hypot(base + dx, height),
    bd = Math.hypot(base - dx, height);
  const title = right ? "AB" : l("sideAngle");
  function drag(e: React.PointerEvent<SVGCircleElement>) {
    const matrix = e.currentTarget.ownerSVGElement?.getScreenCTM();
    if (!matrix) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(
      matrix.inverse(),
    );
    const next = right
      ? (oy - p.y) / 7
      : (Math.atan2(oy - p.y, p.x - ox + 7 * base) * 180) / Math.PI;
    set(Math.min(right ? 8 : 145, Math.max(right ? 2 : 35, Math.round(next))));
  }
  return (
    <div className="refQuad">
      <svg viewBox="0 0 320 156" role="img" aria-label={l(shape)}>
        <polygon
          points={[A, B, C, D].join(" ")}
          stroke="currentColor"
          strokeWidth="1.7"
          fill="var(--tint)"
        />
        <line
          x1={A[0]}
          y1={A[1]}
          x2={C[0]}
          y2={C[1]}
          stroke="var(--bright)"
          strokeWidth="2"
        />
        <line
          x1={B[0]}
          y1={B[1]}
          x2={D[0]}
          y2={D[1]}
          stroke="#c27730"
          strokeWidth="2"
          strokeDasharray="5 3"
        />
        <circle cx={ox} cy={oy} r="3" fill="currentColor" />
        <text x={ox} y={oy - 9}>
          O
        </text>
        {[A, B, C, D].map(([x, y], i) => (
          <g key={i}>
            <text x={x + (i < 2 ? -15 : 15)} y={y + 4}>
              {"ABCD"[i]}
            </text>
            <circle
              cx={x}
              cy={y}
              r={i === 1 ? 5 : 3}
              fill={i === 1 ? "#d58338" : "currentColor"}
            />
          </g>
        ))}
        <circle
          cx={B[0]}
          cy={B[1]}
          r="15"
          fill="transparent"
          className="refHandle"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) drag(e);
          }}
        />
      </svg>
      <div className="refMeasures">
        <span>AO = OC ≈ {round(ac / 2)}</span>
        <span>BO = OD ≈ {round(bd / 2)}</span>
      </div>
      <label>
        {title}
        <input
          type="range"
          aria-label={title}
          min={right ? 2 : 35}
          max={right ? 8 : 145}
          value={value}
          onChange={(e) => set(e.currentTarget.valueAsNumber)}
        />
        <output>
          {value}
          {right ? "" : "°"}
        </output>
      </label>
    </div>
  );
}
// D is the foot of the altitude on a hypotenuse of length 10.
export function RightTriangle() {
  const l = labels(useApp((s) => s.lang));
  const [ad, set] = useState(3.6);
  const x = 40 + 24 * ad;
  const y = 145 - 24 * Math.sqrt(ad * (10 - ad));
  return (
    <div className="refQuad">
      <svg viewBox="0 0 320 170" role="img" aria-label={l("pythagoras")}>
        <polygon
          points={`40,145 ${x},${y} 280,145`}
          stroke="currentColor"
          strokeWidth="1.7"
          fill="var(--tint)"
        />
        <path
          d={`M${x} ${y} V145 m0 -9 h9 v9`}
          stroke="#be7433"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M0 9H9V0"
          transform={`translate(${x} ${y}) rotate(${(Math.atan2(145 - y, 280 - x) * 180) / Math.PI})`}
          stroke="currentColor"
          fill="none"
        />
        <text x={x} y={y - 9}>
          C
        </text>
        <text x={x} y="161">
          D
        </text>
        <text x="29" y="149">
          A
        </text>
        <text x="291" y="149">
          B
        </text>
        <text x={(40 + x) / 2 - 10} y={(145 + y) / 2 - 4}>
          b
        </text>
        <text x={(280 + x) / 2 + 10} y={(145 + y) / 2 - 4}>
          a
        </text>
      </svg>
      <div className="refMeasures">
        a² + b² = {round((10 - ad) * 10)} + {round(ad * 10)} = 100 = c²
      </div>
      <label>
        AD
        <input
          aria-label="AD"
          type="range"
          min="1"
          max="9"
          step="0.1"
          value={ad}
          onChange={(e) => set(e.currentTarget.valueAsNumber)}
        />
        <output>{ad}</output>
      </label>
    </div>
  );
}
