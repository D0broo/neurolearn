import { useState, useLayoutEffect, useRef } from "react";
import { Formula } from "../lesson/Formula";
import { models, type ModelId } from "./models";

export function Curve({
  model,
  integral,
}: {
  model: ModelId;
  integral: boolean;
}) {
  const [label, lo, hi, F, f] = models[model];
  const [x, set] = useState(+(lo + (hi - lo) * 0.7).toFixed(2));
  const ref = useRef<SVGSVGElement>(null);
  const [[width, height], size] = useState([320, 160]);
  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width && height) size([width, height]);
    });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  const fn = integral ? f : F;
  const samples = Array.from(
    { length: 161 },
    (_, i) => lo + ((hi - lo) * i) / 160,
  );
  const ys = samples.map(fn);
  const bottom = Math.min(0, ...ys),
    top = Math.max(0, ...ys);
  const X = (a: number) => 18 + ((width - 36) * (a - lo)) / (hi - lo),
    Y = (y: number) =>
      height - 19 - ((height - 34) * (y - bottom)) / (top - bottom || 1);
  const pt = (a: number, b: number) => X(a) + "," + Y(b);
  const path = (values: number[]) =>
    "M" + values.map((a) => pt(a, fn(a))).join("L");
  const slope = f(x),
    v = fn(x),
    value = integral ? F(x) - F(lo) : slope;
  const eq = integral
    ? "\\int_{" + lo + "}^{" + x + "} " + label + "\\,dx"
    : "f(x)=" + label + ",\\quad f'(" + x + ")";
  return (
    <div className="refDemo">
      <svg
        ref={ref}
        className="refCurve"

        role="img"
        aria-label={eq}
      >
        <defs>
          <pattern
            id="curveGrid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M20 0H0V20"
              fill="none"
              stroke="currentColor"
              opacity=".15"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#curveGrid)" />
        <path
          d={
            "M0 " +
            Y(0) +
            "H" +
            width +
            (lo <= 0 ? "M" + X(0) + " 0V" + height : "")
          }
          stroke="currentColor"
          opacity=".38"
        />
        {integral && (
          <path
            d={
              path([...samples.filter((a) => a < x), x]) +
              "L" +
              pt(x, 0) +
              "L" +
              pt(lo, 0) +
              "Z"
            }
            fill="#20aabb44"
          />
        )}
        <path
          d={path(samples)}
          fill="none"
          stroke="#128b9a"
          strokeWidth="2.8"
        />
        {!integral && (
          <path
            d={
              "M" +
              pt(lo, v + (lo - x) * slope) +
              "L" +
              pt(hi, v + (hi - x) * slope)
            }
            stroke="#e58335"
            strokeWidth="2.4"
          />
        )}
        <path
          d={"M" + pt(x, 0) + "L" + pt(x, v)}
          stroke="#e58335"
          strokeDasharray="4 3"
        />
        <circle
          cx={X(x)}
          cy={Y(v)}
          r="5"
          fill="#e58335"
          stroke="white"
          strokeWidth="1.8"
        />
        <g fill="currentColor" fontSize="10" opacity=".75">
          <text x="8" y={height - 5}>
            {lo}
          </text>
          <text x={width - 8} y={height - 5} textAnchor="end">
            {hi}
          </text>
        </g>
      </svg>
      <label>
        {integral ? "b" : "x"}
        <input
          type="range"
          min={lo}
          max={hi}
          step=".01"
          value={x}
          onChange={(e) => set(e.target.valueAsNumber)}
        />
        <output>{x}</output>
      </label>
      <Formula value={eq + "\\approx " + Number(value.toFixed(4))} />
    </div>
  );
}
