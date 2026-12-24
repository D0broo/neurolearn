import { branchesList } from "../school/catalog";

export type XY = [number, number];
export type Vertex = {
  id: string;
  url: string;
  name: string;
  symbol: string;
  needs: string[];
  wide: XY;
  tall: XY;
  topics?: { id: string; title: string }[];
};
function node(
  url: string,
  name: string,
  symbol: string,
  needs: string[],
  wide: XY,
  tall: XY,
): Vertex {
  return { id: url.split("/").at(-1)!, url, name, symbol, needs, wide, tall };
}
// Edges are teaching recommendations. Store only direct predecessors.
export const nodes = [
  node(
    "/analysis/intro",
    "Множества и функции|Множини та функції",
    "ƒ",
    [],
    [139, 108],
    [110, 54],
  ),
  node(
    "/analysis/limits",
    "Пределы|Границі",
    "lim",
    ["intro"],
    [488, 81],
    [337, 75],
  ),
  node(
    "/analysis/derivatives",
    "Производная|Похідна",
    "∂",
    ["limits"],
    [803, 137],
    [330, 189],
  ),
  node(
    "/analysis/integrals",
    "Интегралы|Інтеграли",
    "∫",
    ["derivatives"],
    [1141, 89],
    [116, 177],
  ),
  node(
    "/algebra/matrices",
    "Матрицы и ранг|Матриці та ранг",
    "Δ",
    [],
    [139, 609],
    [337, 644],
  ),
  node(
    "/algebra/systems",
    "Системы уравнений|Системи рівнянь",
    "Σ",
    ["matrices"],
    [437, 659],
    [332, 761],
  ),
  node("/algebra/vectors", "Векторы|Вектори", "→", [], [513, 461], [329, 406]),
  node(
    "/algebra/complex",
    "Комплексные числа|Комплексні числа",
    "i",
    ["intro", "vectors"],
    [189, 431],
    [332, 526],
  ),
  node(
    "/algebra/planes",
    "Прямая и плоскость|Пряма і площина",
    "∥",
    ["systems", "vectors"],
    [835, 690],
    [333, 880],
  ),
  node(
    "/algebra/curves",
    "Кривые и поверхности|Криві та поверхні",
    "◯",
    ["planes"],
    [1141, 656],
    [114, 882],
  ),
  node(
    "/algebra/eigen",
    "Собственные числа|Власні числа",
    "λ",
    ["matrices", "vectors"],
    [768, 519],
    [110, 645],
  ),
  node(
    "/functional/metrics",
    "Метрические пространства|Метричні простори",
    "d",
    ["limits"],
    [473, 268],
    [112, 288],
  ),
  node(
    "/functional/mappings",
    "Отображения|Відображення",
    "T",
    ["metrics"],
    [155, 254],
    [332, 289],
  ),
  node(
    "/functional/hilbert",
    "Функционалы|Функціонали",
    "ℋ",
    ["metrics", "vectors"],
    [777, 301],
    [110, 526],
  ),
  node(
    "/functional/operators",
    "Спектр операторов|Спектр операторів",
    "σ",
    ["hilbert", "eigen"],
    [1075, 471],
    [112, 762],
  ),
  node(
    "/functional/measure",
    "Мера и интеграл|Міра й інтеграл",
    "μ",
    ["integrals"],
    [1138, 270],
    [110, 408],
  ),
];
function branch(
  id: string,
  symbol: string,
  needs: string[],
  wide: XY,
  tall: XY,
): Vertex {
  const { path, title, entries } = branchesList.find((b) =>
    b.path.endsWith("/" + id),
  )!;
  const topics = entries.map(([url, title]) => ({
    id: url.split("/").at(-1)!,
    title,
  }));
  return { ...node(path, title, symbol, needs, wide, tall), topics };
}
// The links follow the prerequisites of the lessons in each branch.
export const schoolNodes = [
  branch("numbers", "+", [], [139, 108], [110, 58]),
  branch("expressions", "x²", ["numbers"], [460, 84], [335, 72]),
  branch("equations", "=", ["expressions"], [790, 100], [333, 207]),
  branch("fractions", "%", ["numbers"], [205, 336], [111, 194]),
  branch("basics", "∠", [], [139, 600], [110, 330]),
  branch("measure", "S", ["basics", "fractions"], [410, 684], [334, 343]),
  branch(
    "triangles",
    "△",
    ["basics", "fractions", "expressions"],
    [452, 446],
    [111, 466],
  ),
  branch("vectors", "→", ["triangles"], [735, 316], [110, 602]),
  branch("functions", "ƒ", ["equations", "vectors"], [985, 268], [334, 479]),
  branch("calculus", "∂", ["functions"], [1150, 96], [334, 615]),
  branch("data", "P", ["functions"], [1150, 430], [334, 751]),
  branch("figures", "◯", ["vectors"], [893, 502], [111, 738]),
  branch("space", "∥", ["triangles"], [664, 540], [110, 874]),
  branch("solids", "V", ["measure", "figures"], [1135, 664], [334, 887]),
];
// Links that need their own curve on a wide or a tall screen.
export const bends: Record<string, XY> = {
  "intro-complex": [162, 114],
  "matrices-eigen": [-125, -61],
  "systems-planes": [-94, -26],
  "fractions-triangles": [-61, 125],
  "triangles-space": [63, 125],
  "equations-functions": [-61, -112],
  "functions-data": [63, -112],
  "measure-solids": [-61, 145],
};
export function pathTo(id: string, list = nodes) {
  const seen = new Set<string>();
  function visit(k: string) {
    const node = list.find((n) => n.id === k);
    if (!node || seen.has(k)) return;
    node.needs.forEach(visit);
    seen.add(k);
  }
  visit(id);
  return [...seen].map((k) => list.find((n) => n.id === k)!);
}
export function link(a: XY, b: XY, offset: number) {
  const [x, y] = a,
    [u, v] = b;
  const d = Math.hypot(u - x, v - y);
  const nx = (y - v) / d,
    ny = (u - x) / d;
  const step = (t: number, k: number) =>
    [x + t * (u - x) + k * nx, y + t * (v - y) + k * ny].join(" ");
  return (
    "M" +
    a.join(" ") +
    " C" +
    step(0.31, offset) +
    " " +
    step(0.65, offset * 0.5) +
    " " +
    b.join(" ")
  );
}
