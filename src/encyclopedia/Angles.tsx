import { useState } from "react";
import { angles } from "./trigonometry";
import { Formula } from "../lesson/Formula";
import { labels } from "./labels";
import { useApp } from "../app/model";
const titles = ["α", "rad", "sin", "cos", "tan", "cot"];
export function Angles({ initial }: { initial: number }) {
  const [deg, set] = useState(initial);
  const l = labels(useApp((s) => s.lang));
  const a = (deg * Math.PI) / 180,
    x = 84 + 65 * Math.cos(a),
    y = 84 - 65 * Math.sin(a);
  return (
    <div className="refAngles">
      <div className="refCircle">
        <svg viewBox="0 0 168 168" role="img" aria-label={deg + "°"}>
          <path d="M3 84H165M84 3V165" stroke="currentColor" opacity=".38" />
          <circle
            cx="84"
            cy="84"
            r="65"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          />
          {angles.map(([d]) => (
            <circle
              key={d}
              cx={84 + 65 * Math.cos((+d * Math.PI) / 180)}
              cy={84 - 65 * Math.sin((+d * Math.PI) / 180)}
              r="2"
              fill="currentColor"
            />
          ))}
          <path
            d={"M84 84L" + x + " " + y}
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d={"M84 84H" + x} stroke="#0f979b" strokeWidth="3" />
          <path d={"M" + x + " 84V" + y} stroke="#df833e" strokeWidth="3" />
          <circle cx={x} cy={y} r="4.5" fill="#df833e" stroke="white" />
        </svg>
        <div>
          <strong>{deg}°</strong>
          <div>sin α ≈ {+Math.sin(a).toFixed(4)}</div>
          <div>cos α ≈ {+Math.cos(a).toFixed(4)}</div>
          <input
            aria-label={l("angle")}
            type="range"
            min={0}
            max={360}
            step={1}
            value={deg}
            onChange={(e) => set(e.target.valueAsNumber)}
          />
        </div>
      </div>
      <details>
        <summary>{l("angles")}</summary>
        <div className="refAngleScroll">
          <table>
            <thead>
              <tr>
                {titles.map((t) => (
                  <th key={t}>{t}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {angles.map(([d, ...row]) => (
                <tr key={d} data-active={+d === deg}>
                  <th>
                    <button onClick={() => set(+d)} aria-pressed={+d === deg}>
                      {d}°
                    </button>
                  </th>
                  {row.map((v, i) => (
                    <td key={i}>{v === "-" ? "—" : <Formula value={v} />}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
