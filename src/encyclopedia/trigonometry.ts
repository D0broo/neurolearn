import type { RecordSpec } from "./records";
import type { Word } from "./labels";

const m = String.raw;
const circle = "Радианы и единичная окружность",
  addition = "Формулы сложения и двойного угла",
  equations = "Тригонометрические уравнения",
  inequalities = "Тригонометрические неравенства";
export const trigonometry: RecordSpec[] = [];
// Selected worked identities from examples 1, 2, 6 (p. 81), 8–12 (p. 82) and p. 203.
const examples: Record<string, [string, number]> = {
  [m`1\ \mathrm{rad}=\frac{180^\circ}{\pi}`]: [
    m`\frac{5\pi}{18}\cdot\frac{180^\circ}{\pi}=50^\circ`,
    81,
  ],
  [m`\sin(x+2\pi k)=\sin x`]: [m`\sin750^\circ=\sin30^\circ=\frac12`, 81],
  [m`\sin^2 x+\cos^2 x=1`]: [
    m`\begin{gathered}\sin x=-0.8,\quad 3\pi/2<x<2\pi\\ \cos x=\sqrt{1-0.8^2}=0.6\end{gathered}`,
    81,
  ],
  [m`\sin 2x=2\sin x\cos x`]: [m`\sin4x\cos4x\cos8x=\frac14\sin16x`, 82],
  [m`\sin(a\pm b)=\sin a\cos b\pm\cos a\sin b`]: [
    m`\sin15^\circ=\sin(45^\circ-30^\circ)=\frac{\sqrt6-\sqrt2}4`,
    82,
  ],
  [m`\sin3x=3\sin x-4\sin^3x`]: [
    m`\begin{aligned}\sin(2x+x)&=\sin2x\cos x+\cos2x\sin x\\&=2\sin x(1-\sin^2x)\\&\quad+(1-2\sin^2x)\sin x\end{aligned}`,
    82,
  ],
  [m`\sin a+\sin b=2\sin\frac{a+b}2\cos\frac{a-b}2`]: [
    m`\frac{\sin40^\circ+\sin80^\circ}{\cos40^\circ+\cos80^\circ}=\tan60^\circ=\sqrt3`,
    82,
  ],
  [m`\tan x=a\iff x=\arctan a+\pi k`]: [
    m`\tan(x+\pi/4)=\sqrt3\iff x=\pi/12+\pi k`,
    203,
  ],
};
function group(
  lesson: string,
  source: number,
  title: Word,
  items: string[],
  condition?: string,
  aliases?: string,
) {
  for (const math of items)
    trigonometry.push({
      kind: "trig",
      id: "trig-" + title + "-" + math,
      lesson,
      source,
      title,
      math,
      condition,
      aliases,
      example: examples[math]?.[0],
      examplePage: examples[math]?.[1],
    });
}
const integers = m`k\in\mathbb Z`;
group(circle, 77, "radians", [
  m`180^\circ=\pi\ \mathrm{rad}`,
  m`1^\circ=\frac{\pi}{180}\ \mathrm{rad}`,
  m`1\ \mathrm{rad}=\frac{180^\circ}{\pi}`,
  m`P_\alpha=(\cos\alpha,\sin\alpha)`,
]);
group(circle, 77, "tan", [m`\tan x=\frac{\sin x}{\cos x}`], m`\cos x\ne0`);
group(circle, 77, "cot", [m`\cot x=\frac{\cos x}{\sin x}`], m`\sin x\ne0`);
group(
  circle,
  78,
  "base",
  [m`\sin^2 x+\cos^2 x=1`],
  undefined,
  "sin(x)^2+cos(x)^2",
);
group(circle, 78, "base", [m`1+\tan^2 x=\frac1{\cos^2 x}`], m`\cos x\ne0`);
group(circle, 78, "base", [m`1+\cot^2 x=\frac1{\sin^2 x}`], m`\sin x\ne0`);
group(circle, 78, "base", [m`\tan x\cot x=1`], m`\sin x\cos x\ne0`);
group(circle, 78, "bounds", [
  m`-1\le\sin x\le1,\quad -1\le\cos x\le1`,
  m`\tan x,\cot x\in(-\infty,+\infty)`,
]);
group(circle, 78, "signs", [
  m`\begin{array}{c|rrrr}&I&II&III&IV\\\hline\sin &+&+&-&-\\\cos &+&-&-&+\\\tan,\cot&+&-&+&-\end{array}`,
]);
const q = m`\frac{\sqrt2}{2}`,
  r = m`\frac{\sqrt3}{2}`;
export const angles = [
  ["0", "0", "0", "1", "0", "-"],
  ["30", m`\pi/6`, "1/2", r, m`\sqrt3/3`, m`\sqrt3`],
  ["45", m`\pi/4`, q, q, "1", "1"],
  ["60", m`\pi/3`, r, "1/2", m`\sqrt3`, m`\sqrt3/3`],
  ["90", m`\pi/2`, "1", "0", "-", "0"],
  ["180", m`\pi`, "0", "-1", "0", "-"],
  ["270", m`3\pi/2`, "-1", "0", "-", "0"],
  ["360", m`2\pi`, "0", "1", "0", "-"],
];
for (const [d, angle, s, c, t, u] of angles) {
  const x = d + "^\\circ";
  group(
    circle,
    78,
    "angles",
    [
      m`\begin{gathered}${x}=${angle}\ \mathrm{rad}\\\sin ${x}=${s},\quad\cos ${x}=${c}\\${t === "-" ? m`${x}\notin D(\tan)` : m`\tan ${x}=${t}`},\quad${u === "-" ? m`${x}\notin D(\cot)` : m`\cot ${x}=${u}`}\end{gathered}`,
    ],
    undefined,
    ["sin", "cos", "tan", "cot"].map((f) => f + d + " " + f + angle).join(" "),
  );
}
const functions = ["sin", "cos", "tan", "cot"];
for (const [i, fn] of functions.entries()) {
  const f = "\\" + fn;
  group(circle, 78, "symmetry", [m`${f}(-x)=${i === 1 ? "" : "-"}${f} x`]);
  group(
    circle,
    78,
    "period",
    [m`${f}(x+${i < 2 ? "2" : ""}\pi k)=${f} x`],
    integers,
  );
  // For each quadrant pair use the upper sign for addition.
  for (const [angle, signs] of [
    [m`\frac{\pi}{2}`, ["", "\\mp", "\\mp", "\\mp"]],
    [m`\pi`, ["\\mp", "-", "\\pm", "\\pm"]],
    [m`\frac{3\pi}{2}`, ["-", "\\pm", "\\mp", "\\mp"]],
    [m`2\pi`, ["\\pm", "", "\\pm", "\\pm"]],
  ] as const) {
    const partner = angle.includes("frac") ? functions[i ^ 1] : fn;
    group(
      addition,
      79,
      "reduce",
      [m`${f}\left(${angle}\pm x\right)=${signs[i]}${"\\" + partner} x`],
      i < 2 ? undefined : partner === "cot" ? m`\sin x\ne0` : m`\cos x\ne0`,
    );
  }
}
group(addition, 79, "sum", [
  m`\sin(a\pm b)=\sin a\cos b\pm\cos a\sin b`,
  m`\cos(a\pm b)=\cos a\cos b\mp\sin a\sin b`,
]);
group(
  addition,
  79,
  "sum",
  [m`\tan(a\pm b)=\frac{\tan a\pm\tan b}{1\mp\tan a\tan b}`],
  m`\cos a\cos b\cos(a\pm b)\ne0`,
);
group(
  addition,
  79,
  "sum",
  [m`\cot(a\pm b)=\frac{\cot a\cot b\mp1}{\cot b\pm\cot a}`],
  m`\sin a\sin b\sin(a\pm b)\ne0`,
);
group(addition, 79, "double", [
  m`\sin 2x=2\sin x\cos x`,
  m`\cos 2x=\cos^2 x-\sin^2 x`,
  m`\cos 2x=2\cos^2 x-1`,
  m`\cos 2x=1-2\sin^2 x`,
]);
group(
  addition,
  79,
  "double",
  [m`\tan 2x=\frac{2\tan x}{1-\tan^2 x}`],
  m`\cos x\cos 2x\ne0`,
);
group(
  addition,
  79,
  "double",
  [m`\cot 2x=\frac{\cot^2 x-1}{2\cot x}`],
  m`\sin 2x\ne0`,
);
group(addition, 79, "triple", [
  m`\sin3x=3\sin x-4\sin^3x`,
  m`\cos3x=4\cos^3x-3\cos x`,
]);
group(addition, 79, "half", [
  m`\sin^2 x=\frac{1-\cos 2x}2`,
  m`\cos^2 x=\frac{1+\cos 2x}2`,
]);
group(addition, 79, "halfang", [
  m`\sin\frac{x}{2}=\pm\sqrt{\frac{1-\cos x}2}`,
  m`\cos\frac{x}{2}=\pm\sqrt{\frac{1+\cos x}2}`,
]);
group(
  addition,
  79,
  "halfang",
  [
    m`\tan\frac{x}{2}=\pm\sqrt{\frac{1-\cos x}{1+\cos x}}`,
    m`\tan\frac{x}{2}=\frac{\sin x}{1+\cos x}`,
  ],
  m`\cos x\ne-1`,
);
group(
  addition,
  79,
  "halfang",
  [
    m`\cot\frac{x}{2}=\pm\sqrt{\frac{1+\cos x}{1-\cos x}}`,
    m`\cot\frac{x}{2}=\frac{\sin x}{1-\cos x}`,
  ],
  m`\cos x\ne1`,
);
group(
  addition,
  79,
  "halfang",
  [
    m`\tan\frac{x}{2}=\frac{1-\cos x}{\sin x}`,
    m`\cot\frac{x}{2}=\frac{1+\cos x}{\sin x}`,
  ],
  m`\sin x\ne0`,
);
group(addition, 79, "sumprod", [
  m`\sin a+\sin b=2\sin\frac{a+b}2\cos\frac{a-b}2`,
  m`\sin a-\sin b=2\cos\frac{a+b}2\sin\frac{a-b}2`,
  m`\cos a+\cos b=2\cos\frac{a+b}2\cos\frac{a-b}2`,
  m`\cos a-\cos b=-2\sin\frac{a+b}2\sin\frac{a-b}2`,
]);
group(
  addition,
  79,
  "sumprod",
  [m`\tan a\pm\tan b=\frac{\sin(a\pm b)}{\cos a\cos b}`],
  m`\cos a\cos b\ne0`,
);
group(
  addition,
  79,
  "sumprod",
  [
    m`\cot a+\cot b=\frac{\sin(a+b)}{\sin a\sin b}`,
    m`\cot a-\cot b=\frac{\sin(b-a)}{\sin a\sin b}`,
  ],
  m`\sin a\sin b\ne0`,
);
group(addition, 80, "prodsum", [
  m`\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}2`,
  m`\sin a\cos b=\frac{\sin(a+b)+\sin(a-b)}2`,
  m`\cos a\cos b=\frac{\cos(a-b)+\cos(a+b)}2`,
]);
const sub = m`t=\tan(x/2),\quad\cos(x/2)\ne0`;
group(
  addition,
  80,
  "universal",
  [m`\sin x=\frac{2t}{1+t^2}`, m`\cos x=\frac{1-t^2}{1+t^2}`],
  sub,
);
group(
  addition,
  80,
  "universal",
  [m`\tan x=\frac{2t}{1-t^2}`],
  sub + m`,\ t^2\ne1`,
);
group(
  addition,
  80,
  "universal",
  [m`\cot x=\frac{1-t^2}{2t}`],
  sub + m`,\ t\ne0`,
);
const ac = m`\operatorname{arccot}`;
for (const [f, inv, domain, range, negative] of [
  [m`\sin`, m`\arcsin`, "[-1,1]", m`[-\pi/2,\pi/2]`, "-"],
  [m`\cos`, m`\arccos`, "[-1,1]", m`[0,\pi]`, m`\pi-`],
  [m`\tan`, m`\arctan`, m`\mathbb R`, m`(-\pi/2,\pi/2)`, "-"],
  [m`\cot`, ac, m`\mathbb R`, m`(0,\pi)`, m`\pi-`],
]) {
  group(circle, 80, "inverseTrig", [m`${inv}(${f} x)=x`], m`x\in${range}`);
  group(
    circle,
    80,
    "inverseTrig",
    [m`${f}(${inv} x)=x`, m`${inv}(-x)=${negative}${inv} x`],
    m`x\in${domain}`,
  );
}
group(
  circle,
  80,
  "inverseTrig",
  [
    m`\sin(\arccos x)=\cos(\arcsin x)=\sqrt{1-x^2}`,
    m`\arcsin x+\arccos x=\frac{\pi}{2}`,
  ],
  "|x|\\le 1",
);
group(circle, 80, "inverseTrig", [m`\arctan x+${ac} x=\frac{\pi}{2}`]);
group(
  equations,
  202,
  "equations",
  [
    m`\sin x=a\iff x=(-1)^k\arcsin a+\pi k`,
    m`\cos x=a\iff x=\pm\arccos a+2\pi k`,
  ],
  m`|a|\le1,\quad ${integers}`,
);
group(equations, 202, "equations", [
  m`|a|>1\Rightarrow\{x:\sin x=a\}=\{x:\cos x=a\}=\varnothing`,
]);
group(
  equations,
  202,
  "equations",
  [
    m`\sin x=0\iff x=\pi k`,
    m`\sin x=\pm1\iff x=\pm\pi/2+2\pi k`,
    m`\cos x=0\iff x=\pi/2+\pi k`,
    m`\cos x=1\iff x=2\pi k`,
    m`\cos x=-1\iff x=\pi+2\pi k`,
  ],
  integers,
);
group(
  equations,
  203,
  "equations",
  [m`\tan x=a\iff x=\arctan a+\pi k`, m`\cot x=a\iff x=${ac}a+\pi k`],
  integers,
);
group(
  equations,
  203,
  "equations",
  [m`a\sin x+b\cos x=R\sin(x+\varphi)`],
  m`R=\sqrt{a^2+b^2}>0,\quad\cos\varphi=a/R,\ \sin\varphi=b/R`,
);

for (const [f, shift, above, below] of [
  [
    m`\sin`,
    m`2\pi k`,
    [m`\arcsin a`, m`\pi-\arcsin a`],
    [m`\pi-\arcsin a`, m`2\pi+\arcsin a`],
  ],
  [
    m`\cos`,
    m`2\pi k`,
    [m`-\arccos a`, m`\arccos a`],
    [m`\arccos a`, m`2\pi-\arccos a`],
  ],
  [m`\tan`, m`\pi k`, [m`\arctan a`, m`\pi/2`], [m`-\pi/2`, m`\arctan a`]],
  [m`\cot`, m`\pi k`, ["0", ac + " a"], [ac + " a", m`\pi`]],
] as const) {
  const bounded = shift.startsWith("2");
  for (const greater of [true, false])
    for (const strict of [false, true]) {
      const [left, right] = greater ? above : below;
      const operator = greater
        ? strict
          ? ">"
          : "\\ge"
        : strict
          ? "<"
          : "\\le";
      const l = strict || (!bounded && !left.includes("a")) ? "(" : "[";
      const r = strict || (!bounded && !right.includes("a")) ? ")" : "]";
      group(
        inequalities,
        bounded ? 216 : 217,
        "inequalities",
        [m`${f} x${operator} a\iff x-${shift}\in${l}${left},\,${right}${r}`],
        bounded ? m`|a|\le1,\quad ${integers}` : integers,
      );
    }
}
group(
  inequalities,
  216,
  "inequalities",
  [m`a>1\Rightarrow f(x)<a,\quad a<-1\Rightarrow f(x)>a`],
  m`f\in\{\sin,\cos\},\quad x\in\mathbb R`,
);
