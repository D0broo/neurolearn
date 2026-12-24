import { supplements } from "./supplements";
import { placement } from "./tables";
import { reading } from "../school/readings";
import { schoolOffsets } from "../school/books";
import { courseBooks, type BookId } from "../sources/books";
import { extensions } from "./extensions";
import { schoolRules } from "./schoolRules";
import { universityRules } from "./universityRules";
import { trigonometry } from "./trigonometry";
import type { Lesson } from "../app/model";
import {
  records,
  type Illustration,
  type Kind,
  type RecordSpec,
} from "./records";
import type { Word } from "./labels";

type Text = (value: string) => string;
type Course = Record<string, { lessons: Lesson[]; title: string }>;
type Label = (key: Word) => string;
export type Entry = Illustration & {
  id: string;
  title: string;
  math: string;
  path: string;
  lesson: string;
  description: string;
  kind: Kind;
  source: { book: BookId; page: number; printed: number };
  unit: Lesson;
  example?: string;
  examplePage?: number;
  condition?: string;
  model?: RecordSpec["model"];

  school: boolean;
  terms: string;
  expression: string;
  group: string;
  location: ReturnType<typeof placement>;
};

const symbols: Record<string, string> = {
  π: "pi",
  θ: "theta",
  α: "alpha",
  β: "beta",
  γ: "gamma",
  λ: "lambda",
  φ: "phi",
  ω: "omega",
  Δ: "delta",
  δ: "delta",
  ε: "epsilon",
  "∞": "infty",
  "∫": "int",
  "∬": "iint",
  "∮": "oint",
  "√": "sqrt",
  "∑": "sum",
  Σ: "sum",
  "∂": "partial",
  "∇": "nabla",
  "∈": "in",
  "∪": "cup",
  "∩": "cap",
  "⊆": "subseteq",
  "∀": "forall",
  "∃": "exists",
  "∅": "varnothing",
  "≈": "approx",
  ℝ: "mathbbR",
  "²": "^2",
  "³": "^3",
  "⁴": "^4",
  ⁿ: "^n",
  "−": "-",
  "′": "'",
  "≤": "le",
  "≥": "ge",
  "≠": "ne",
  "±": "pm",
  "×": "times",
  "∠": "angle",
  "∥": "parallel",
  "⊥": "perp",
  "→": "to",
};
// Titles and labels repeat in hundreds of entries and on every search.
const normal = new Map<string, string>();
export function normalize(raw: string) {
  let value = normal.get(raw);
  if (value === undefined) normal.set(raw, (value = simplify(raw)));
  return value;
}
function simplify(raw: string) {
  const s = Array.from(raw, (c) => symbols[c] ?? c)
    .join("")
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/°|\^\\circ/g, "")
    .replace(/\\?alpha|α/g, "a")
    .replace(/\\?beta|β/g, "b")
    .replace(
      /\\(?:left|right|qquad|quad|cdot|displaystyle|limits|operatorname|text|,|!|;|:| )/g,
      "",
    )
    .replace(
      /\\(?:d|t)?frac\s*(\{[^{}]*\}|\\[a-z]+|\w)\s*(\{[^{}]*\}|\\[a-z]+|\w)/g,
      "$1/$2",
    )
    .replace(/\\|[{}()\s*·]/g, "")
    .replace(/ctg/g, "cot")
    .replace(/tg/g, "tan");
  return s.replace(/(sin|cos|tan|cot)([a-z])\^2/g, "$1^2$2");
}

const definitions = new Set([
  "sets",
  "function",
  "continuity",
  "sequences",
  "derivative",
  "differential",
  "primitive",
  "numbers",
  "spectrum",
  "forms",
  "metric",
  "complete",
  "contraction",
  "compact",
  "bounded",
  "weak",
  "measure",
  "measurable",
  "convergence",
  "lebesgue",
  "resolvent",
  "dot",
  "plane",
  "rank",
  "inverse",
]);
const theoremNames = new Set([
  "Теорема Виета",
  "Теорема косинусов",
  "Теорема синусов",
  "Сумма углов треугольника",
  "Неравенство треугольника",
]);
function keyAlias(id: string) {
  return id === "standard" ? "sin(x)/x sinx/x lim sin x/x" : "";
}
const shortId = (s: string) => {
  let h = 0;
  for (const c of s) h = (Math.imul(h, 31) + c.charCodeAt(0)) | 0;
  return (h >>> 0).toString(36);
};
export function catalog(topics: Course, t: Text, l: Label, only?: Lesson) {
  const course = new Map<
    string,
    { lesson: Lesson; path: string; group: string }
  >();
  for (const [url, topic] of Object.entries(topics))
    for (const lesson of topic.lessons) {
      const key = lesson.school ? lesson.title : lesson.id;
      course.set(key, {
        lesson,
        path: url + "/" + lesson.id,
        group: t(topic.title),
      });
    }
  const list: Entry[] = [];
  const seen = new Set<string>();
  const byNumber = new Map<number, string>();
  for (const [key, { lesson }] of course)
    if (lesson.school) byNumber.set(reading(lesson.school).id, key);

  function add(r: RecordSpec, desc?: string) {
    const { lesson, path, group } = course.get(r.lesson)!;
    if (only && only !== lesson) return;
    const title = r.title ? l(r.title) : t(lesson.title);
    const description =
      desc ??
      (r.title === "halfang" && r.math.includes("\\pm") ? l("halfHint") : "");
    const printed =
      r.source ??
      (lesson.school ? reading(lesson.school).theory[0] : lesson.refs.lecture);
    const schoolBook = printed >= 362 ? "schoolGeometry" : "schoolAlgebra";
    const source = lesson.school
      ? {
          book: schoolBook as BookId,
          page: printed - schoolOffsets[schoolBook],
          printed,
        }
      : { book: courseBooks(path).lecture, page: printed, printed };
    const signature =
      path +
      "|" +
      r.math.replace(/\\(?:left|right|,|;|quad|qquad|cdot)|\s/g, "");
    if (seen.has(signature)) return;
    seen.add(signature);

    const location = placement(
      lesson,
      path.slice(0, path.lastIndexOf("/")),
      group,
      t,
    );
    const words = [
      title,
      l(r.kind),
      t(lesson.title),
      group,
      location?.heading ?? "",
      location ? l(location.table) : "",
      r.aliases ?? "",
      ...(r.math.includes("\\pm")
        ? [
            r.math.replaceAll("\\pm", "+").replaceAll("\\mp", "-"),
            r.math.replaceAll("\\pm", "-").replaceAll("\\mp", "+"),
          ]
        : []),
      r.condition ?? "",
      keyAlias(r.lesson),
      r.example ?? "",
      description,
    ];
    let expression: string | undefined, terms: string | undefined;
    list.push({
      ...r,
      source,
      unit: lesson,
      id: shortId(r.id),
      title,
      lesson: t(lesson.title),
      group,
      path,
      description,
      location,
      // Only the search needs these two.
      get expression() {
        return (expression ??= normalize(r.math));
      },
      get terms() {
        return (terms ??= words.map(normalize).join(" "));
      },
      school: !!lesson.school,
    });
  }
  for (const r of [...records, ...trigonometry])
    add(
      r,
      r.kind === "theorem" && r.lesson !== "numbers"
        ? t(course.get(r.lesson)!.lesson.theory[0])
        : undefined,
    );
  for (const { lessonId, page, note, ...record } of supplements) {
    add(
      {
        ...record,
        id: "supplement-" + lessonId + "-" + record.math,
        lesson: byNumber.get(lessonId)!,
        source: page,
      },
      note ? l(note) : undefined,
    );
  }
  for (const [key, { lesson, path }] of course) {
    if (only && only !== lesson) continue;
    let description = "",
      i = 0;
    for (const line of lesson.theory) {
      if (!line.startsWith("$")) {
        description = t(line);
        continue;
      }
      if (lesson.school && reading(lesson.school).id === 41) continue; // Individual identities are indexed from page 33 below.
      const math = line.slice(1),
        j = i++;
      if ((key === "derivative" && j > 0) || (key === "methods" && j === 1))
        continue;
      let kind: Kind =
        j === 0 && definitions.has(key) ? "definition" : "formula";
      if (
        (lesson.school &&
          [50, 51, 53, 55, 56, 57, 58, 70, 72, 73, 112].includes(
            reading(lesson.school).id,
          )) ||
        theoremNames.has(key) ||
        (j === 1 && ["mean", "hospital"].includes(key))
      )
        kind = "theorem";
      const condition =
        key === "mean" && j === 1 ? lesson.theory[1].slice(1) : undefined;
      if ((key === "mean" || key === "hospital") && j === 1)
        description = t(lesson.theory[0]) + " " + description;
      add(
        {
          kind,
          id: path + "/" + j,
          lesson: key,
          math,
          condition,
        },
        description,
      );
    }
    if (lesson.school && reading(lesson.school).id !== 41) {
      const { extension } = reading(lesson.school);
      add({
        kind: "formula",
        id: path + "/extension",
        lesson: key,
        math: extension,
      });
    }
  }
  function append(key: string, page: number, items: string[]) {
    const courseItem = course.get(key)!;
    if (only && only !== courseItem.lesson) return;
    const n = courseItem.lesson.school
      ? reading(courseItem.lesson.school).id
      : 0;
    const kind: Kind = [
      51, 52, 53, 54, 55, 56, 57, 58, 72, 74, 92, 93, 112, 113, 116,
    ].includes(n)
      ? "theorem"
      : n === 75
        ? "trig"
        : n === 109 || n === 106
          ? "derivative"
          : n === 125 || n === 126 || n === 127
            ? "integral"
            : "formula";
    for (const math of items) {
      const condition =
        key === "function"
          ? String.raw`\lim_{x\to a}f(x)=A,\quad\lim_{x\to a}g(x)=B`
          : key === "mean"
            ? String.raw`a<b,\quad f,g\in C[a,b]\cap C^1(a,b)`
            : key === "taylor" && math.startsWith("R_")
              ? String.raw`f\in C^{n+1},\quad\min(x,a)<\xi<\max(x,a)`
              : key === "surfaces"
                ? "a,b,c,p,q>0"
                : n === 62
                  ? String.raw`m,n\in\mathbb N`
                  : n === 122
                    ? String.raw`a,b>0,\ a,b\ne1,\ x,y>0`
                    : undefined;
      const hint =
        n === 16
          ? l("bisectorHint")
          : n === 18 && !math.startsWith("\\sum") && !math.startsWith("N_")
            ? l("regularHint")
            : n === 27 && math.startsWith("s=")
              ? l("speedHint")
              : n === 51
                ? l("interiorHint")
                : undefined;
      add(
        {
          id: key + "/" + math,
          lesson: key,
          math,
          source: page,
          kind,
          condition,
        },
        hint,
      );
    }
  }
  for (const [id, page, items] of schoolRules)
    append(byNumber.get(id)!, page, items);
  for (const [id, page, items] of universityRules) append(id, page, items);
  for (const [id, math, title, condition] of extensions) {
    const lesson = typeof id === "number" ? byNumber.get(id)! : id;
    add({
      lesson,
      math,
      title,
      condition,
      kind: "formula",
      id: "extra/" + id + "/" + math,
    });
  }
  return list;
}
// Keep symbolic queries case-insensitive and tolerate common word forms in both course languages.
function stem(s: string) {
  return s
    .replace(
      /(дифференциальн|диференціальн|уравнен|рівнян)(ое|ые|е|і|ия|ие|ня)$/u,
      "$1",
    )
    .replace(/(производн|похідн)(ая|ые|а|і|ої|ой|ую)$/u, "$1")
    .replace(
      /(синус|косинус|тангенс|логарифм|интеграл|інтеграл)(а|у|ы|и)$/u,
      "$1",
    );
}
export function match(list: Entry[], q: string) {
  const n = normalize(q);
  if (!n) return list;
  const tokens = q.trim().split(/\s+/).map(normalize).filter(Boolean).map(stem);
  const functionQuery = /^(sin|cos|tan|cot|ln|log|exp|sqrt)(x)?$/.test(n);
  function rank(e: Entry) {
    if (e.expression === n) return 0;
    const title = normalize(e.title);
    if (title === n) return 1;
    if (e.expression.startsWith(n) || e.expression.startsWith("int" + n))
      return 2;
    if (functionQuery && e.expression.includes("arc" + n)) return 6;
    if (title.includes(n) || e.expression.includes(n)) return 3;
    if (e.terms.includes(n)) return 4;
    if (
      tokens.length &&
      tokens.every((a) => e.terms.includes(a) || e.expression.includes(a))
    )
      return 5;
    return 7;
  }
  return list
    .map((e) => ({ e, rank: rank(e) }))
    .filter((v) => v.rank < 7)
    .sort((a, b) => a.rank - b.rank)
    .map((v) => v.e);
}
