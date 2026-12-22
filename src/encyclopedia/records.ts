import type { ModelId } from "./models";
import type { Word } from "./labels";
const m = String.raw;
export type Kind =
  | "formula"
  | "definition"
  | "symbol"
  | "theorem"
  | "axiom"
  | "integral"
  | "derivative"
  | "trig";
export type Quad = "parallelogram" | "rhombus" | "square" | "rectangle";
export type Illustration = {
  shape?: Quad | "rightTriangle";
  proof?: string[];
  reasoning?: Word;
};
export type RecordSpec = Illustration & {
  model?: ModelId;
  id: string;
  kind: Kind;
  lesson: string;
  title?: Word;
  math: string;
  condition?: string;
  example?: string;
  examplePage?: number;
  source?: number;
  aliases?: string;
};
export const records: RecordSpec[] = [];
type Row = [Word | [Word, ModelId], string, string?, string?, number?, string?];
function table(
  kind: Kind,
  lesson: string,
  page: number | undefined,
  rows: Row[],
) {
  for (const [name, math, condition, example, source = page, aliases] of rows) {
    const [title, model] = typeof name === "string" ? [name, undefined] : name;
    records.push({
      model,
      id: kind + "-" + title + "-" + math,
      kind,
      title,
      math,
      condition,
      example,
      source,
      lesson,
      aliases,
    });
  }
}
table("derivative", "derivative", 24, [
  [
    ["power", "square"],
    m`(x^n)'=nx^{n-1}`,
    m`\begin{gathered} x>0,\ n\in\mathbb R\\ x\in\mathbb R,\ n\in\mathbb Z_{\ge 1}\end{gathered}`,
    m`(x^3)'=3x^2`,
    24,
    "x^2 2x x^n",
  ],
  [["sin", "sine"], m`(\sin x)'=\cos x`, undefined, m`(\sin 2x)'=2\cos 2x`],
  [["cos", "cosine"], m`(\cos x)'=-\sin x`, undefined, m`(\cos 3x)'=-3\sin 3x`],
  [
    ["log", "natural"],
    m`(\ln x)'=\frac1x`,
    "x>0",
    m`(\ln(x^2))'=\frac2x,\quad x\ne0`,
  ],
  [["exp", "exponential"], m`(e^x)'=e^x`, undefined, m`(e^{2x})'=2e^{2x}`],
  [["constant", "constant"], m`(C)'=0`, m`C\in\mathbb R`, "(7)'=0", 24],
  [["recip", "reciprocal"], m`\left(\frac1x\right)'=-\frac1{x^2}`, m`x\ne0`],
  [["root", "squareRoot"], m`(\sqrt{x})'=\frac1{2\sqrt{x}}`, "x>0"],
  [["exp", "baseTwo"], m`(a^x)'=a^x\ln a`, "a>0"],
  [
    ["log", "logTwo"],
    m`(\log_a x)'=\frac1{x\ln a}`,
    m`x>0,\quad a>0,\quad a\ne1`,
  ],
  [["log", "logTen"], m`(\lg x)'=\frac1{x\ln 10}`, "x>0"],
  [["tan", "tangent"], m`(\tan x)'=\frac1{\cos^2x}`, m`\cos x\ne0`],
  [["cot", "cotangent"], m`(\cot x)'=-\frac1{\sin^2x}`, m`\sin x\ne0`],
  [["asin", "arcsin"], m`(\arcsin x)'=\frac1{\sqrt{1-x^2}}`, "|x|<1"],
  [["acos", "arccos"], m`(\arccos x)'=-\frac1{\sqrt{1-x^2}}`, "|x|<1"],
  [["atan", "arctan"], m`(\arctan x)'=\frac1{1+x^2}`],
  [["acot", "arccot"], m`(\operatorname{arccot} x)'=-\frac1{1+x^2}`],
  [["sum", "sum"], m`(u\pm v)'=u'\pm v'`, undefined, undefined, 24],
  [
    ["product", "product"],
    m`(uv)'=u'v+uv'`,
    undefined,
    m`(x\sin x)'=\sin x+x\cos x`,
    24,
  ],
  [
    ["quotient", "quotient"],
    m`\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}`,
    m`v\ne0`,
    undefined,
    24,
  ],
  [
    ["chain", "chain"],
    m`(f(g(x)))'=f'(g(x))g'(x)`,
    undefined,
    m`(\sin(x^2))'=2x\cos(x^2)`,
    24,
  ],
]);
table("integral", "primitive", 34, [
  [
    ["power", "powerInt"],
    m`\int x^n\,dx=\frac{x^{n+1}}{n+1}+C`,
    m`x>0,\quad n\in\mathbb R,\quad n\ne-1`,
    m`\int x^2\,dx=\frac{x^3}3+C`,
  ],
  [
    ["recip", "lnInt"],
    m`\int\frac{dx}{x}=\ln|x|+C`,
    m`x\ne0`,
    undefined,
    34,
    "∫1/x dx",
  ],
  [["exp", "exponential"], m`\int e^x\,dx=e^x+C`],
  [["exp", "expInt"], m`\int a^x\,dx=\frac{a^x}{\ln a}+C`, m`a>0,\quad a\ne1`],
  [["root", "rootInt"], m`\int\frac{dx}{\sqrt x}=2\sqrt x+C`, "x>0"],
  [
    ["atan", "atanInt"],
    m`\int\frac{dx}{x^2+a^2}=\frac1a\arctan\frac xa+C`,
    "a>0",
    m`\int\frac{dx}{1+x^2}=\arctan x+C`,
  ],
  [
    ["asin", "asinInt"],
    m`\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa+C`,
    "|x|<a",
  ],
  [
    ["log", "hypInt"],
    m`\int\frac{dx}{x^2-a^2}=\frac1{2a}\ln\left|\frac{x-a}{x+a}\right|+C`,
    m`a>0,\quad x\ne\pm a`,
  ],
  [
    ["log", "invInt"],
    m`\int\frac{dx}{a^2-x^2}=\frac1{2a}\ln\left|\frac{a+x}{a-x}\right|+C`,
    m`a>0,\quad x\ne\pm a`,
  ],
  [
    ["log", "asinhInt"],
    m`\int\frac{dx}{\sqrt{x^2+p}}=\ln|x+\sqrt{x^2+p}|+C`,
    m`p\ne0,\quad x^2+p>0`,
  ],
]);
table("integral", "trig", 34, [
  [["sin", "sinInt"], m`\int\sin x\,dx=-\cos x+C`],
  [["cos", "cosInt"], m`\int\cos x\,dx=\sin x+C`],
  [["tan", "tanInt"], m`\int\tan x\,dx=-\ln|\cos x|+C`, m`\cos x\ne0`],
  [["cot", "cotInt"], m`\int\cot x\,dx=\ln|\sin x|+C`, m`\sin x\ne0`],
  [
    ["recip", "cscInt"],
    m`\int\frac{dx}{\sin x}=\ln\left|\tan\frac x2\right|+C`,
    m`\sin x\ne0`,
  ],
  [
    ["recip", "secInt"],
    m`\int\frac{dx}{\cos x}=\ln|\sec x+\tan x|+C`,
    m`\cos x\ne0`,
    undefined,
    34,
  ],
  [
    ["tan", "sec2Int"],
    m`\int\frac{dx}{\cos^2x}=\tan x+C`,
    m`\cos x\ne0`,
    undefined,
    34,
  ],
  [
    ["cot", "csc2Int"],
    m`\int\frac{dx}{\sin^2x}=-\cot x+C`,
    m`\sin x\ne0`,
    undefined,
    34,
  ],
]);
table("integral", "methods", 34, [
  [
    ["sub", "subInt"],
    m`\int f(g(x))g'(x)\,dx=F(g(x))+C`,
    m`F'=f`,
    m`\int 2x e^{x^2}\,dx=e^{x^2}+C`,
  ],
  [
    ["parts", "partsInt"],
    m`\int u\,dv=uv-\int v\,du`,
    m`u,v\in C^1`,
    m`\int xe^x\,dx=(x-1)e^x+C`,
    35,
  ],
]);
table("symbol", "sets", undefined, [
  ["belongs", m`\in`, undefined, m`3\in\{1,2,3\}`],
  ["union", m`\cup`, undefined, m`\{1,2\}\cup\{2,3\}=\{1,2,3\}`],
  ["intersect", m`\cap`, undefined, m`\{1,2\}\cap\{2,3\}=\{2\}`],
  ["subset", m`\subseteq`, undefined, m`\{1\}\subseteq\{1,2\}`],
  ["emptyset", m`\varnothing`, undefined, m`\{1\}\cap\{2\}=\varnothing`],
  ["real", m`\mathbb R`, undefined, m`\sqrt 2\in\mathbb R`],
  ["forall", m`\forall`, undefined, m`\forall x\in\mathbb R:\ x^2\ge0`],
  ["exists", m`\exists`, undefined, m`\exists x\in\mathbb R:\ x^2=2`],
]);
table("symbol", "sequences", undefined, [
  ["infinity", m`\infty`, undefined, m`\lim_{n\to\infty}\frac1n=0`],
]);
table("symbol", "taylor", undefined, [
  ["sumop", m`\sum`, undefined, m`\sum_{k=1}^3 k=6`],
]);
table("symbol", "differential", undefined, [
  ["approx", m`\approx`, undefined, m`\sqrt{1.02}\approx1.01`],
]);
table("symbol", "derivative", 24, [
  ["derivative", m`\frac{d}{dx}`, undefined, m`\frac{d}{dx}x^2=2x`],
]);
table("symbol", "primitive", 33, [
  ["integral", m`\int`, undefined, m`\int 2x\,dx=x^2+C`],
]);
table("formula", "conics", 22, [
  ["ellipse", m`\frac{x^2}{a^2}+\frac{y^2}{b^2}=1`, "a,b>0"],
  ["hyperbola", m`\frac{x^2}{a^2}-\frac{y^2}{b^2}=1`, "a,b>0"],
  ["parabola", m`y^2=2px`, "p>0", undefined, 22],
  ["circle", m`(x-x_0)^2+(y-y_0)^2=R^2`, "R>0", undefined, 22],
]);
table("formula", "surfaces", 25, [
  [
    "ellipsoid",
    m`\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1`,
    "a,b,c>0",
  ],
]);
table("formula", "derivative", 25, [
  [
    "tangent",
    m`y=f(a)+f'(a)(x-a)`,
    undefined,
    m`f(x)=x^2,\ a=1\ \Rightarrow\ y=2x-1`,
  ],
  [
    "normal",
    m`y=f(a)-\frac{x-a}{f'(a)}`,
    m`f'(a)\ne 0`,
    m`f'(a)=0\ \Rightarrow\ x=a`,
  ],
]);
const pythagoras = m`a^2+b^2=c^2`;
records.push({
  id: "theorem-pythagoras-" + pythagoras,
  kind: "theorem",
  title: "pythagoras",
  lesson: "Гипотенуза и катеты",
  shape: "rightTriangle",
  math: pythagoras,
  condition: m`\angle C=90^\circ`,
  example: "3^2+4^2=5^2",
  proof: [
    m`CD\perp AB,\quad D\in AB`,
    m`\triangle ACD\sim\triangle ABC\Rightarrow b^2=c\cdot AD`,
    m`\triangle CBD\sim\triangle ABC\Rightarrow a^2=c\cdot DB`,
    m`a^2+b^2=c(AD+DB)=c^2`,
  ],
});
table("theorem", "mean", 28, [
  [
    "rolle",
    m`\exists c\in(a,b): f'(c)=0`,
    m`a<b,\ f\in C[a,b]\cap C^1(a,b),\ f(a)=f(b)`,
    m`f(x)=x^2,\ [-1,1],\ c=0`,
  ],
]);
table("theorem", "Определённый интеграл и площадь", 322, [
  [
    "fundamental",
    m`\int_a^b f(x)\,dx=F(b)-F(a)`,
    m`f\in C[a,b],\quad F'=f`,
    m`\int_0^2 3x^2\,dx=8`,
  ],
]);
table("theorem", "numbers", 20, [
  ["moivre", m`(\cos x+i\sin x)^n=\cos(nx)+i\sin(nx)`, m`n\in\mathbb Z`],
]);
table("symbol", "Радианы и единичная окружность", undefined, [
  ["pi", m`\pi`, m`\pi\approx3.14159265`, m`180^\circ=\pi\ \mathrm{rad}`],
  ["angle", m`\angle`, undefined, m`\angle ABC=90^\circ`],
]);
table("symbol", "standard", 17, [
  ["euler", "e", m`e\approx2.71828183`, m`\lim_{n\to\infty}(1+1/n)^n=e`],
]);
table("symbol", "function", 11, [
  ["limit", m`\lim`, undefined, m`\lim_{x\to0}\frac{\sin x}{x}=1`],
]);
table("symbol", "numbers", 20, [["imaginary", "i", m`i^2=-1`, m`(1+i)^2=2i`]]);
table("symbol", "determinant", 10, [
  ["det", m`\det`, undefined, m`\det\begin{pmatrix}1&2\\3&4\end{pmatrix}=-2`],
]);
table("symbol", "line", 21, [
  ["parallel", m`\parallel`, undefined, m`(y=2x+1)\parallel(y=2x-1)`],
  ["perp", m`\perp`, undefined, m`(y=2x)\perp(y=-x/2)`],
]);
table("symbol", "dot", 18, [["norm", m`\|v\|`, undefined, m`\|(3,4)\|_2=5`]]);
table("symbol", "functions", undefined, [["abs", "|x|", undefined, "|-5|=5"]]);
table("symbol", "functions", undefined, [
  ["root", m`\sqrt{x}`, "x\\ge0", m`\sqrt{25}=5`],
]);
