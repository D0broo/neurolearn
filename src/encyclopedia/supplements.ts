import type { Kind, Illustration } from "./records";
import type { Word } from "./labels";

type Supplement = Illustration & {
  lessonId: number;
  page: number;
  kind: Kind;
  title: Word;
  math: string;
  condition?: string;
  note?: Word;
  example?: string;
  examplePage?: number;
};
export const supplements: Supplement[] = [];
type Extra = Partial<
  Pick<
    Supplement,
    "note" | "proof" | "reasoning" | "shape" | "example" | "examplePage"
  >
>;
function topic(
  lessonId: number,
  page: number,
  kind: Kind,
  title: Word,
  condition?: string,
) {
  return (math: string, extras?: Extra) =>
    supplements.push({
      lessonId,
      page,
      kind,
      title,
      condition,
      math,
      ...extras,
    });
}
const m = String.raw;

// School algebra, chapters 6, 27 and 28.
const exponential = topic(
  119,
  66,
  "formula",
  "powerLaws",
  m`a,b>0,\quad x,y\in\mathbb R`,
);
for (const math of [
  m`a^{x+y}=a^xa^y`,
  m`a^{x-y}=\frac{a^x}{a^y}`,
  m`(a^x)^y=a^{xy}`,
  m`(ab)^x=a^xb^x`,
  m`\left(\frac ab\right)^x=\frac{a^x}{b^x}`,
  m`a^{-x}=\frac{1}{a^x}`,
  m`a^0=1`,
])
  exponential(math);
topic(
  128,
  335,
  "formula",
  "addRule",
  m`A\cap B=\varnothing`,
)(m`|A\cup B|=|A|+|B|`);
topic(128, 335, "formula", "multiplyRule")(m`|A\times B|=|A|\cdot|B|`);
topic(
  128,
  336,
  "formula",
  "ordered",
  m`0\le k\le n,\quad k,n\in\mathbb Z`,
)(m`A_n^k=\frac{n!}{(n-k)!}=k!\binom nk`);
topic(
  86,
  347,
  "theorem",
  "disjoint",
  m`A\cap B=\varnothing`,
)(m`P(A\cup B)=P(A)+P(B)`);
topic(
  130,
  348,
  "formula",
  "bernoulli",
  m`0<p<1,\quad k=0,\dots,n`,
)(m`P(X=k)=\binom nk p^k(1-p)^{n-k}`, { note: "independentTrials" });
topic(
  87,
  348,
  "definition",
  "frequencyValue",
  m`n=\sum_i n_i>0`,
)(m`w_i=\frac{n_i}n,\quad\sum_i w_i=1`);
topic(
  87,
  349,
  "definition",
  "modeValue",
  m`n_i=\max_j n_j`,
)(m`x_i\in\operatorname{Mode}(X)`, {
  example: m`n_6=5=\max_j n_j\Rightarrow \operatorname{Mo}=6`,
  examplePage: 348,
});
topic(
  87,
  349,
  "definition",
  "rangeValue",
)(m`R=x_{\max}-x_{\min}`, { example: m`R=11-5=6`, examplePage: 349 });
topic(
  87,
  349,
  "definition",
  "varianceValue",
  m`n\ge1`,
)(m`D=\frac1n\sum_{i=1}^n(x_i-\bar x)^2`);
topic(87, 349, "definition", "stdValue")(m`\sigma=\sqrt D`);

// Triangles. Use A opposite a, B opposite b and C opposite c.
topic(
  52,
  374,
  "definition",
  "triangleDefinition",
)(m`\triangle ABC,\quad C\notin\overleftrightarrow{AB}`, {
  note: "triangleNote",
});
topic(52, 374, "formula", "trianglePerimeter")(m`P=a+b+c,\quad p=\frac{P}{2}`);
topic(76, 375, "definition", "triMedian", m`M\in BC,\quad BM=MC`)(m`m_a=AM`);
topic(
  76,
  375,
  "theorem",
  "triMedian",
  m`M=\tfrac{B+C}{2},\quad G=\tfrac{A+B+C}{3}`,
)(m`AG=\frac23 m_a,\quad GM=\frac13 m_a`);
topic(
  76,
  375,
  "definition",
  "triHeight",
  m`H\in\overleftrightarrow{BC},\quad AH\perp BC`,
)(m`h_a=AH=\frac{2S}{a}`);
topic(
  76,
  375,
  "formula",
  "bisectorLength",
  m`D\in BC,\quad\angle BAD=\angle DAC`,
)(m`AD=\frac{2bc\cos(A/2)}{b+c}`);
topic(
  76,
  375,
  "formula",
  "bisectorLength",
  m`p=\frac{a+b+c}{2}`,
)(m`\ell_a=\frac{2\sqrt{bc\,p(p-a)}}{b+c}`);
topic(
  52,
  374,
  "theorem",
  "outsideAngle",
)(m`\gamma_{\rm ext}=\alpha+\beta>\max(\alpha,\beta)`, {
  proof: [
    m`\alpha+\beta+\gamma=180^\circ`,
    m`\gamma_{\rm ext}=180^\circ-\gamma=\alpha+\beta`,
  ],
});
topic(
  76,
  375,
  "theorem",
  "triHeight",
  m`S=pr,\quad 2p=a+b+c`,
)(m`\frac1{h_a}+\frac1{h_b}+\frac1{h_c}=\frac1r`, {
  proof: [
    m`h_a=2S/a,\quad h_b=2S/b,\quad h_c=2S/c`,
    m`\frac{a+b+c}{2S}=\frac p{pr}=\frac1r`,
  ],
});
topic(
  76,
  375,
  "theorem",
  "triBisector",
  m`K\in AC,\quad\angle ABK=\angle KBC`,
)(m`\frac{AK}{KC}=\frac{AB}{BC}`, {
  proof: [
    m`\frac{AK}{KC}=\frac{S_{ABK}}{S_{CBK}}`,
    m`\frac{S_{ABK}}{S_{CBK}}=\frac{AB\sin\angle ABK}{BC\sin\angle KBC}=\frac{AB}{BC}`,
  ],
});
const median = topic(76, 375, "theorem", "triMedian");
median(m`m_a=\frac12\sqrt{2b^2+2c^2-a^2}`);
median(m`m_a^2+m_b^2+m_c^2=\frac34(a^2+b^2+c^2)`);
topic(
  72,
  375,
  "theorem",
  "triMiddle",
  m`M\in AB,\ AM=MB,\quad N\in BC,\ BN=NC`,
)(m`MN\parallel AC,\quad MN=\frac{AC}2`, {
  proof: [
    m`\frac{BM}{BA}=\frac{BN}{BC}=\frac12`,
    m`\triangle BMN\sim\triangle BAC\Rightarrow\frac{MN}{AC}=\frac12`,
    m`\angle BMN=\angle BAC\Rightarrow MN\parallel AC`,
  ],
});
topic(
  74,
  392,
  "theorem",
  "pythagorasBack",
)(m`a^2+b^2=c^2\Rightarrow\angle C=90^\circ`, {
  proof: [
    m`\cos C=\frac{a^2+b^2-c^2}{2ab}=0`,
    m`0^\circ<C<180^\circ\Rightarrow C=90^\circ`,
  ],
});
topic(
  74,
  392,
  "theorem",
  "rightMedian",
  m`C=90^\circ`,
)(m`m_c=R=\frac c2`, {
  proof: [m`4m_c^2=2a^2+2b^2-c^2=c^2`, m`2R=\frac{c}{\sin C}=c`],
});
topic(
  53,
  401,
  "theorem",
  "isosceles",
)(m`\angle B=\angle C\Rightarrow AB=AC`, {
  proof: [m`\frac{AB}{AC}=\frac{\sin C}{\sin B}=1`],
});
const equilateral = topic(53, 401, "theorem", "equilateral", m`a=b=c`);
equilateral(m`\angle A=\angle B=\angle C=60^\circ`);
equilateral(m`h=\frac{a\sqrt3}{2},\quad S=\frac{a^2\sqrt3}{4}`, {
  proof: [m`h^2=a^2-(a/2)^2=\tfrac34a^2`, m`S=\tfrac12 ah=\tfrac{\sqrt3}4a^2`],
});
equilateral(m`R=2r=\frac{a\sqrt3}{3}`);

// Quadrilaterals, chapters 33–34. O denotes the intersection of the diagonals.
topic(
  69,
  409,
  "theorem",
  "quad",
)(m`\angle A+\angle B+\angle C+\angle D=360^\circ`);
topic(
  69,
  409,
  "theorem",
  "cyclic",
)(m`\angle A+\angle C=\angle B+\angle D=180^\circ`);
topic(69, 409, "theorem", "tangential")(m`AB+CD=BC+DA`);
topic(
  69,
  409,
  "definition",
  "parallelogram",
)(m`AB\parallel CD,\quad AD\parallel BC`, { shape: "parallelogram" });
const para = topic(69, 409, "theorem", "parallelogram");
para(m`\angle A=\angle C,\quad \angle B=\angle D`, { shape: "parallelogram" });
para(m`\angle A+\angle B=180^\circ`, { shape: "parallelogram" });
para(m`\triangle ABC\cong\triangle CDA`, { shape: "parallelogram" });
const center = m`O=AC\cap BD`;
topic(
  69,
  409,
  "theorem",
  "quadProperty",
  center,
)(m`AO=OC,\quad BO=OD`, {
  note: "quadExplanation",
  shape: "parallelogram",
  reasoning: "quadProof",
  proof: [m`A=0,\ B=u,\ D=v,\ C=u+v`, m`\frac{A+C}2=\frac{u+v}2=\frac{B+D}2`],
});
topic(
  69,
  409,
  "theorem",
  "quadCriterion",
  center,
)(
  m`\begin{gathered}AO=OC,\ BO=OD\\ \Downarrow\\ AB\parallel CD,\ AD\parallel BC\end{gathered}`,
  {
    note: "quadConverse",
    shape: "parallelogram",
    proof: [
      m`A+C=2O=B+D`,
      m`B-A=C-D,\quad D-A=C-B`,
      m`\overrightarrow{AB}=\overrightarrow{DC},\quad \overrightarrow{AD}=\overrightarrow{BC}`,
    ],
  },
);
const criterion = topic(69, 409, "theorem", "quadCriterion");
criterion(m`AB\parallel CD,\ AB=CD\Rightarrow AD\parallel BC`, {
  shape: "parallelogram",
});
criterion(
  m`\begin{gathered}AB=CD,\ BC=DA\\\Downarrow\\ AB\parallel CD,\ AD\parallel BC\end{gathered}`,
  { shape: "parallelogram" },
);
topic(
  69,
  409,
  "formula",
  "parallelogram",
  m`\varphi=\angle AOD`,
)(m`S=\tfrac12 AC\cdot BD\sin\varphi`, {
  shape: "parallelogram",
  example: m`S=\frac12\cdot3\cdot5\cdot\sin60^\circ=\frac{15\sqrt3}{4}\ \mathrm{cm}^2`,
  examplePage: 410,
});
topic(
  17,
  410,
  "definition",
  "rectangle",
)(m`\angle A=\angle B=\angle C=\angle D=90^\circ`, { shape: "rectangle" });
topic(
  19,
  410,
  "theorem",
  "rectangle",
)(m`AC=BD=\sqrt{AB^2+BC^2}`, {
  shape: "rectangle",
  proof: [m`AC^2=AB^2+BC^2`, m`BD^2=AB^2+AD^2=AC^2`],
});
topic(
  19,
  410,
  "definition",
  "square",
)(m`AB=BC=CD=DA,\quad \angle A=90^\circ`, { shape: "square" });
topic(
  19,
  410,
  "formula",
  "square",
)(m`P=4a,\quad S=a^2,\quad d=a\sqrt2`, { shape: "square" });
topic(
  19,
  410,
  "theorem",
  "square",
)(m`AC=BD,\quad AC\perp BD,\quad\angle BAC=45^\circ`, { shape: "square" });
topic(71, 410, "definition", "rhombus")(m`AB=BC=CD=DA`, { shape: "rhombus" });
topic(
  71,
  410,
  "theorem",
  "rhombus",
)(m`AC\perp BD,\quad\angle BAC=\angle CAD`, {
  shape: "rhombus",
  proof: [
    m`\triangle ABC\cong\triangle ADC\Rightarrow\angle BAC=\angle CAD`,
    m`O=AC\cap BD,\quad BO=OD`,
    m`\triangle AOB\cong\triangle AOD`,
    m`\angle AOB=\angle AOD=90^\circ`,
  ],
});
topic(
  70,
  410,
  "theorem",
  "trapezoid",
  m`AD\parallel BC,\quad AB=CD,\quad AB\nparallel CD`,
)(m`AC=BD,\quad\angle A=\angle D`);

// Circles. For secants P is outside the circle, A and C are the nearer intersections.
topic(
  57,
  445,
  "theorem",
  "chords",
  m`K=AB\cap CD`,
)(m`AK\cdot KB=CK\cdot KD`, {
  example: m`x(18-x)=4\cdot8\Rightarrow x\in\{2,16\}`,
  examplePage: 446,
});
topic(
  57,
  445,
  "theorem",
  "secants",
  m`A\in PB,\quad C\in PD`,
)(m`PA\cdot PB=PC\cdot PD`);
topic(
  57,
  445,
  "theorem",
  "tangentSecant",
  m`PT\perp OT,\quad A\in PB`,
)(m`PT^2=PA\cdot PB`);

// Euclidean solid geometry, chapter 36.
const axiom = topic(110, 460, "axiom", "spaceLaws");
axiom(m`\forall\alpha\ \exists A\in\alpha,\ B\notin\alpha`, {
  note: "planePoints",
});
axiom(
  m`\begin{gathered}A\ne B,\ C\notin\overleftrightarrow{AB}\\\Downarrow\\\exists!\,\alpha:\ A,B,C\in\alpha\end{gathered}`,
  { note: "planeUnique" },
);
axiom(m`A,B\in\alpha,\ A\ne B\Rightarrow\overleftrightarrow{AB}\subset\alpha`, {
  note: "planeLine",
});
axiom(
  m`\begin{gathered}\alpha\ne\beta,\ P\in\alpha\cap\beta\\\Downarrow\\\exists!\,\ell:\ \alpha\cap\beta=\ell,\ P\in\ell\end{gathered}`,
  { note: "planeMeet" },
);
