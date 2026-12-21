import { grades, routes } from "./grades";

// The source index stays stable for bookmarks and prerequisite references.
// Every topic belongs to exactly one branch of the international catalogue.
const branches: [string, string, string, number[]][][] = [
  [
    ["numbers", "Числа и действия", "Числа та дії", [1, 5, 8]],
    ["fractions", "Дроби и проценты", "Дроби й відсотки", [2, 3, 6, 7, 4]],
    ["expressions", "Выражения", "Вирази", [9, 13, 14, 15]],
    [
      "equations",
      "Уравнения и неравенства",
      "Рівняння й нерівності",
      [10, 12, 16, 17, 22],
    ],
    ["functions", "Функции", "Функції", [11, 18, 21, 23, 25, 26]],
    ["calculus", "Начала анализа", "Початки аналізу", [24, 27]],
    [
      "data",
      "Последовательности и вероятность",
      "Послідовності й імовірність",
      [19, 28, 20],
    ],
  ],
  [
    ["basics", "Основы геометрии", "Основи геометрії", [1, 2, 8, 9]],
    ["measure", "Измерения", "Вимірювання", [3, 4, 5, 16]],
    ["triangles", "Треугольники", "Трикутники", [10, 11, 14, 15, 19]],
    [
      "figures",
      "Многоугольники и окружность",
      "Многокутники й коло",
      [13, 6, 12, 20],
    ],
    [
      "vectors",
      "Координаты и векторы",
      "Координати й вектори",
      [7, 17, 18, 24],
    ],
    ["space", "Прямые и плоскости", "Прямі й площини", [21, 22, 23]],
    ["solids", "Геометрические тела", "Геометричні тіла", [25, 26, 27, 28]],
  ],
];
const slugs = [
  "natural fractions decimals percent divisibility operations ratio rational polynomials linear line systems expressions powers roots quadratic inequalities parabola sequences probability power radicals trigonometry derivative exponential logarithm integral combinations",
  "segments angles perimeter area scale circle plane lines transversal triangles congruence tangent quadrilaterals similarity pythagoras areas coordinates vectors trigonometry transforms planes parallel perpendicular vectors3 prism pyramid cone sphere",
];
export const aliases = new Map<string, string>();
export const canonical = new Map<string, string>();
export const fields = ["algebra", "geometry"].map((name, i) => {
  const path = "/school/" + name;
  const old = grades.flatMap((g) => routes(g)[i].entries);
  const units = branches[i].map(([slug, ru, uk, indexes]) => {
    const sub = path + "/" + slug;
    const entries = indexes.map((j) => {
      const [legacy, title] = old[j - 1];
      const url = sub + "/" + slugs[i].split(" ")[j - 1];
      canonical.set(legacy, url);
      aliases.set(legacy, url);
      return [url, title] as [string, string];
    });
    aliases.set(sub, entries[0][0]);
    return { path: sub, title: ru + "|" + uk, entries };
  });
  return {
    path,
    title: i ? "Геометрия|Геометрія" : "Алгебра|Алгебра",
    units,
    entries: units.map((b) => [b.entries[0][0], b.title] as [string, string]),
  };
});
export const branchesList = fields.flatMap((f) => f.units);
export function schoolRoute(path: string) {
  if (path === "/lab" && location.hash === "#school") return "/school/lab";
  const m = path.match(
    /^\/school\/(5|6|7|8|9|10|11)(?:\/(algebra|geometry)(?:\/(\d+)(?:\/(\d+))?)?)?$/,
  );
  if (!m) return aliases.get(path) ?? path;
  if (!m[2]) return "/school";
  if (!m[3]) return "/school/" + m[2];
  const base = aliases.get("/school/" + m[1] + "/" + m[2] + "/" + m[3]);
  return base ? base + (m[4] ? "/" + m[4] : "") : path;
}
export const pathFor = (legacy: string) => canonical.get(legacy)!;
