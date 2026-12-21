export { numberOf } from "./readings";
import { fmt, formula, integral } from "../laboratory/expression";
import type { Unit, Diagram } from "./course";
export type Control = {
  key: string;
  value: number;
  min: number;
  max: number;
  step: number;
};
type Result = { diagram: Diagram; steps: string[]; answer: string };
type Tool = { controls: Control[]; compute: (v: number[]) => Result };
const num = (n: number) => fmt(n, 5);
const pi = Math.PI;
export function toolFor(id: number, d: Diagram): Tool | null {
  const [a, b, c, e, f, g] = d.values;
  const spec = (
    keys: string,
    init: number[],
    fn: (...v: number[]) => [number[], string, ...string[]],
    signed = false,
    integer = false,
  ): Tool => ({
    controls: keys
      .split(" ")
      .map((key, i) => ({
        key,
        value: init[i],
        min: signed ? -100 : integer ? 1 : 0.01,
        max: key === "α" ? 360 : integer ? 100 : 1000,
        step: integer ? 1 : 0.1,
      })),
    compute(v) {
      const [values, answer, ...steps] = fn(...v);
      if (!values.every(Number.isFinite) || /NaN|Infinity|—/.test(answer))
        throw Error();
      return {
        diagram: { kind: id === 32 ? "segment" : d.kind, values },
        answer,
        steps,
      };
    },
  });
  switch (id) {
    case 20:
    case 110:
    case 111:
    case 112:
    case 113:
    case 131:
    case 132:
      return spec("a b h", [a, b, c], (x, y, z) => [
        [x, y, z],
        id === 110
          ? "z=" + z
          : id === 111
            ? "d=" + y
            : id === 112
              ? "d=" + z
              : id === 113
                ? "S=" + num(x * y)
                : "V=" +
                  num(x * y * z) +
                  ",\\quad S=" +
                  num(2 * (x * y + x * z + y * z)),
        "S_0=" + x + "\\cdot " + y + "=" + num(x * y),
        "V=abh,\\quad S=2(ab+ah+bh)",
      ]);
    case 133:
    case 134:
      return spec("a h", [a, b], (x, y) => {
        const l = Math.hypot(x / 2, y);
        return [
          [x, y],
          "V\\approx " +
            num((x * x * y) / 3) +
            ",\\quad S_L\\approx " +
            num(2 * x * l),
          "l=\\sqrt{h^2+(a/2)^2}\\approx " + num(l),
          "S_L=2al,\\quad V=a^2h/3",
        ];
      });
    case 135:
    case 136:
      return spec("r h", [a, b], (r, h) => {
        const cone = id === 136,
          l = cone ? Math.hypot(r, h) : h,
          L = (cone ? 1 : 2) * pi * r * l,
          V = (pi * r * r * h) / (cone ? 3 : 1);
        return [
          [r, h],
          "V\\approx " + num(V) + ",\\quad S_L\\approx " + num(L),
          cone
            ? "l=\\sqrt{" + r + "^2+" + h + "^2}\\approx " + num(l)
            : "C=2\\pi\\cdot " + r,
          "V=\\pi\\cdot " + r + "^2\\cdot " + h + (cone ? "/3" : ""),
          "S\\approx " + num(L + (cone ? 1 : 2) * pi * r * r),
        ];
      });
    case 137:
    case 138:
    case 139:
      return spec("r", [a], (r) => [
        [r],
        "S\\approx " +
          num(4 * pi * r * r) +
          ",\\quad V\\approx " +
          num((4 * pi * r ** 3) / 3),
        "S=4\\pi\\cdot " + r + "^2",
        "V=4\\pi\\cdot " + r + "^3/3",
      ]);
    case 117:
      return spec("x y z", [a, b, c], (x, y, z) => [
        [x, y, z],
        "d\\approx " + num(Math.hypot(x, y, z)),
        "d^2=" + num(x * x + y * y + z * z),
      ]);
    case 118:
      return spec(
        "a₁ a₂ a₃ b₁ b₂ b₃",
        [a, b, c, e, f, g],
        (x, y, z, u, v, w) => [
          [x, y, z, u, v, w],
          "a\\cdot b=" + num(x * u + y * v + z * w),
          num(x * u) + "+(" + num(y * v) + ")+(" + num(z * w) + ")",
        ],
        true,
      );
    case 13:
    case 14:
      return spec(
        "A B",
        [a, b],
        (x, y) => [
          [x, y, (x + y) / 2],
          "AB=" + num(Math.abs(x - y)) + ",\\quad M=" + num((x + y) / 2),
          "M=(A+B)/2",
        ],
        true,
      );
    case 15:
    case 16:
    case 38:
    case 50:
    case 51:
    case 116: {
      const total = id === 15 || id === 38 ? 90 : 180;
      const s = spec("α", [id === 16 ? b : a], (x) => [
        id === 51 ? [x] : id === 16 ? [x / 2, x] : [x, total],
        "\\beta=" + num(id === 16 ? x / 2 : total - x) + "^\\circ",
        id === 16 ? x + "/2" : total + "-" + x,
      ]);
      s.controls[0].max = total - 0.01;
      return s;
    }
    case 32:
      return spec("m ℓ", [a, c], (m, l) => [
        [0, m * l],
        "L=" + num(m * l),
        "L=" + m + "·" + l,
      ]);
    case 33:
      return spec("a b k", [2, 1, b], (x, y, k) => [
        [x * k, y * k],
        "S'=" + num(x * y * k * k),
        "S=" + num(x * y),
        "S'=k^2 S",
      ]);
    case 17:
    case 19:
      return spec("a b", [a, b], (x, y) => [
        [x, y],
        "S=" + num(x * y) + ",\\quad P=" + num(2 * x + 2 * y),
        "S=" + x + "\\cdot " + y,
        "P=2(" + x + "+" + y + ")",
      ]);
    case 18: {
      const s = spec("n a", [a, b], (x, y) => [
        [x, y],
        "P=" + num(x * y),
        "P=" + x + "\\cdot " + y,
      ]);
      s.controls[0] = { key: "n", min: 3, max: 48, value: a, step: 1 };
      return s;
    }
    case 34:
    case 35:
    case 94:
      return spec(
        id === 94 ? "r α" : "r",
        id === 94 ? [6, a] : [a],
        (r, t = 360) => [
          id === 94 ? [t, r] : [r, 360],
          "S\\approx " +
            num((pi * r * r * t) / 360) +
            ",\\quad L\\approx " +
            num((2 * pi * r * t) / 360),
          "S=" + t + "/360\\cdot\\pi\\cdot " + r + "^2",
        ],
      );
    case 36:
      return spec(
        "x y Δx Δy",
        [a, b, c - a, e - b],
        (x, y, u, v) => [
          [x, y, x + u, y + v],
          "B(" + num(x + u) + "," + num(y + v) + ")",
          "B=A+\\Delta",
        ],
        true,
      );
    case 37:
      return spec(
        "x₁ x₂ y",
        [a, c, b],
        (x, u, y) => [
          [x, y, u, y],
          "AB=" + num(Math.abs(x - u)),
          "AB=|x_2-x_1|",
        ],
        true,
      );
    case 95:
      return spec(
        "x y",
        [a, b],
        (x, y) => [
          [x, y, y, x],
          "A''=(" + y + "," + x + ")",
          "A'=(" + x + "," + -y + ")",
          "R_{90^\\circ}(x,-y)=(y,x)",
        ],
        true,
      );
    case 96:
      return spec(
        "x y k",
        [a, b, c / a],
        (x, y, k) => {
          if (k === 0) throw Error();
          return [
            [x, y, k * x, k * y],
            "A'=(" + num(k * x) + "," + num(k * y) + ")",
            "(x',y')=(kx,ky)",
          ];
        },
        true,
      );
    case 90:
      return spec(
        "x₁ y₁ x₂ y₂",
        [a, b, c, e],
        (x, y, u, v) => [
          [x, y, u, v],
          "\\overrightarrow{AB}=(" + num(u - x) + "," + num(v - y) + ")",
          "(x_2-x_1,y_2-y_1)",
        ],
        true,
      );
    case 88:
    case 91:
      return spec(
        "x₁ y₁ x₂ y₂",
        [a, b, c, e],
        (x, y, u, v) => [
          [x, y, u, v],
          d.kind === "vectors"
            ? "a\\cdot b=" + num(x * u + y * v)
            : "AB\\approx " + num(Math.hypot(u - x, v - y)),
          d.kind === "vectors"
            ? "a\\cdot b=(" + x + ")(" + u + ")+(" + y + ")(" + v + ")"
            : "\\overrightarrow{AB}=(" + num(u - x) + "," + num(v - y) + ")",
        ],
        true,
      );
    case 39:
      return spec(
        "y₁ y₂",
        [a, b],
        (x, y) => [[x, y], "d=" + num(Math.abs(x - y)), "d=|y_1-y_2|"],
        true,
      );
    case 53: {
      const s = spec("γ", [180 - a - b], (g) => [
        [(180 - g) / 2, (180 - g) / 2],
        "\\alpha=" + num((180 - g) / 2) + "^\\circ",
        "2\\alpha=180^\\circ-" + g + "^\\circ",
      ]);
      s.controls[0].max = 179.99;
      return s;
    }
    case 52:
    case 56:
      return spec("A B", [a, b], (x, y) => {
        if (x + y >= 180) throw Error();
        return [
          [x, y],
          "C=" + num(180 - x - y) + "^\\circ",
          "C=180^\\circ-" + x + "^\\circ-" + y + "^\\circ",
        ];
      });
    case 54:
      return spec("a b", [(b - a) / 2, (b + a) / 2], (x, y) => [
        [Math.abs(x - y), x + y],
        num(Math.abs(x - y)) + "<c<" + num(x + y),
        "|a-b|<c<a+b",
      ]);
    case 57:
    case 58: {
      const s = spec("α", [a], (x) => [
        [x],
        "\\beta=" + num(id === 57 ? 90 - x : x / 2) + "^\\circ",
        id === 57 ? "90-" + x : x + "/2",
      ]);
      s.controls[0].max = id === 57 ? 89.99 : 359.99;
      return s;
    }
    case 69:
      return spec("a b", [a, 5], (x, y) => [
        [x, x, 0.8 * y, 0.6 * y],
        "P=" + num(2 * (x + y)),
        "2(" + x + "+" + y + ")",
      ]);
    case 70:
    case 77:
      return spec("a b h", [a, b, c], (x, y, z) => [
        [x, y, z, (x - y) / 2],
        "m=" + num((x + y) / 2) + ",\\quad S=" + num(((x + y) * z) / 2),
        "S=mh",
      ]);
    case 71:
      return spec("d₁ d₂", [a, b], (x, y) => [
        [x, y],
        "S=" + num((x * y) / 2),
        "S=" + x + "\\cdot " + y + "/2",
      ]);
    case 72:
    case 73:
      return spec("k", [a], (x) => [
        [x],
        "S'=" + num(6 * x * x),
        "B'C'=4\\cdot " + x + "=" + num(4 * x),
      ]);
    case 114:
    case 115:
      return spec("p h", [a, b], (p, h) => [
        [p, h],
        "l\\approx " +
          num(Math.hypot(p, h)) +
          ",\\quad \\tan\\alpha=" +
          num(h / p),
        "l^2=p^2+h^2",
        "\\alpha\\approx " + num((Math.atan2(h, p) * 180) / pi) + "^\\circ",
      ]);
    case 55:
    case 74:
    case 75:
    case 76:
    case 93:
      return spec("a b", [a, b], (x, y) => {
        const l = Math.hypot(x, y);
        return [
          [x, y],
          "c\\approx " + num(l) + ",\\quad S=" + num((x * y) / 2),
          "P\\approx " + num(x + y + l),
          "\\tan\\alpha\\approx " +
            num(y / x) +
            ",\\quad\\sin\\alpha\\approx " +
            num(y / l),
        ];
      });
    case 89: {
      const s = spec(
        "x y r",
        [a, b, c],
        (x, y, r) => [
          [x, y, r],
          "(x-(" + x + "))^2+(y-(" + y + "))^2=" + num(r * r),
          "r^2=" + num(r * r),
        ],
        true,
      );
      s.controls[2].min = 0.01;
      return s;
    }
    case 92: {
      const s = spec("a b α", [a, b, c], (x, y, t) => [
        [x, y, t],
        "c\\approx " +
          num(Math.sqrt(x * x + y * y - 2 * x * y * Math.cos((t * pi) / 180))),
        "c^2=a^2+b^2-2ab\\cos\\alpha",
      ]);
      s.controls[2].max = 179.99;
      return s;
    }
  }
  return null;
}
export function expressionFor(id: number, d: Diagram) {
  const [a, b, c] = d.values;
  if (id === 127) return a + "x-x^2";
  if (id === 126) return "2x";
  if (id === 106 || id === 107) return "x^2";
  if (id === 109) return "x*(x+" + a + ")";
  if (id === 2) return a + b + "/5";
  if (id === 3) return String(c);
  if (id === 4) return a + "/" + b + "*40";
  if (id === 10) return a + "/100*200";
  if (id === 11) return "0.25x=" + a;
  if (id === 26) return "x/" + c + "=" + num(a);
  if (id === 27) return a + "x=" + a * c;
  if (id === 29) return a + "+" + (b - a);
  if (id === 30 || id === 44) return a + "x+(" + b + ")=" + num(a * c + b);
  if (id === 31) return "(" + a + ")*(" + c + ")";
  if (id === 59) return "(x^2-" + b * b + ")/(x-" + b + ")";
  if (id === 60) return a + "/(x-" + b + ")=2";
  if (id === 66 || id === 67 || id === 68)
    return a + "x^2+(" + b + ")x+(" + c + ")=0";
  if (id === 78) return "-2x=" + -2 * a;
  if (id === 79) return "(x-" + b + ")/(x-" + a + ")";
  if (id === 80) return "(x-" + a + ")*(x-" + b + ")";
  if (id === 83) return "x^2=" + a + "x";
  if (id === 84) return a + "+" + b + "*(x-1)";
  if (id === 85) return a + "*" + b + "^(x-1)";
  if (id === 98) return "1/sqrt(x-" + a + ")";
  if (id === 99) return "abs(x-" + a + ")=2";
  if (id === 101) return "sqrt(x)=" + Math.sqrt(b);
  if (id === 103) return "sin(" + a + "x)=0";
  if (id === 119) return "2^(x+1)=" + 2 ** b;
  if (id === 121) return "4^x-" + 2 ** b + "*2^x=0";
  if (id === 123) return "ln(x-1)/ln(2)=" + b;
  if (id === 1) return "5+3*(" + num(b / 3 - 2) + "+2)";
  if (id === 23) return "1/" + b / 2 + "+1/" + b;
  if (id === 9) return num(0.2 * c) + "/0.2";
  if (id === 43) return a + "x+" + b + "=" + num(a * c + b);
  if (id === 45 || id === 48 || id === 49)
    return a + "x+" + b + "=" + c + "x+" + d.values[3];
  if (id === 100) return "sqrt(x+1)=" + a;
  switch (d.kind) {
    case "fraction":
      return a + "/" + b;
    case "line":
      return a + "x+(" + b + ")";
    case "poly":
      return a + "x^2+(" + b + ")x+(" + c + ")";
    case "exp":
      return a + "^x";
    case "sqrt":
      return "sqrt(x)";
    case "log":
      return "ln(x)/ln(" + a + ")";
    case "sine":
      return "sin(" + a + "x)";
    case "double":
      return a + "sin(2x)";
    case "unit":
      return "sin(x)";
    case "bars":
      return "(" + d.values.join("+") + ")/" + d.values.length;
    case "sum":
      return a + "+" + b;
    case "absolute":
      return "abs(x-" + a + ")";
    case "inverse":
      return a + "/x";
    case "power":
      return "x^(" + a + ")";
    case "intersection":
      return "x^2-" + a + "x";
    case "hyperbola":
      return a + "/(x-" + b + ")";
    default:
      return "x^2";
  }
}

// A bounded graphing interval. Do not connect samples through a pole.
export function investigate(raw: string, x: number, span: number) {
  const sides = raw.replace(/^\s*(?:f\(x\)|y)\s*=/i, "").split("=");
  if (
    sides.length > 2 ||
    !Number.isFinite(x) ||
    !Number.isFinite(span) ||
    span <= 0 ||
    Math.abs(x) > 10000
  )
    throw Error();
  const left = formula(sides[0]),
    right = sides.length === 2 ? formula(sides[1]) : null;
  const f = (v: number) => left.f(v) - (right?.f(v) ?? 0);
  const paths: string[] = [],
    roots: number[] = [];
  const scale = 228 / span;
  const X = (v: number) => 280 + v * scale,
    Y = (v: number) => 170 - v * scale;
  for (const item of [left, right]) {
    if (!item) break;
    let path = "",
      last = false,
      prev = NaN;
    for (let i = 0; i <= 600; i++) {
      const t = span * (i / 300 - 1),
        val = item.f(t);
      const valid = Number.isFinite(val) && Math.abs(Y(val) - 170) < 600;
      if (valid)
        path +=
          (last && Math.abs(val - prev) < span ? "L" : "M") +
          X(t).toFixed(2) +
          " " +
          Y(val).toFixed(2);
      last = valid;
      prev = val;
      if (!right || item !== left) continue;
      let l = t - span / 300,
        h = t;
      if (i && Number.isFinite(f(t)) && f(t) * f(l) <= 0 && f(t) !== f(l)) {
        for (let j = 0; j < 42; j++) {
          const mid = (h + l) / 2;
          if (f(l) * f(mid) <= 0) h = mid;
          else l = mid;
        }
        if (Math.abs(f(h)) < 1e-7 && roots.every((r) => Math.abs(r - h) > 1e-5))
          roots.push(h);
      }
    }
    paths.push(path);
  }
  const y = left.f(x),
    deriv = left.series(x, 1)[1];
  const value = (v: number) => (Number.isFinite(v) ? num(v) : "\\text{—}");
  const constant = !/x(?!p)/i.test(raw);
  return {
    paths,
    scale,
    marker: [X(x), Y(y)],
    roots: roots.map((x) => [X(x), Y(left.f(x))]),
    problem: left.tex + (right ? "=" + right.tex : ""),
    steps: right
      ? ["f(" + x + ")=" + value(y), "g(" + x + ")=" + value(right.f(x))]
      : constant
        ? []
        : [
            "f'(" + x + ")\\approx " + value(deriv),
            "\\int_0^{" +
              x +
              "}f(t)\\,dt\\approx " +
              value(integral(left.f, 0, x)),
          ],
    answer: right
      ? roots.length
        ? "x\\approx " +
          roots
            .slice(0, 10)
            .map((v) => num(v))
            .join(",\\;")
        : "\\text{—}"
      : constant
        ? value(y)
        : "f(" + x + ")\\approx " + value(y),
  };
}
