import type { Word } from "./labels";
import { chapterInfo } from "../school/books";
import { numberOf } from "../school/readings";
import type { Lesson } from "../app/model";

// The order here also defines the reading order in the menu.
export const tableGroups = {
  arithmetic: ["numbers", "fractions"],
  algebra: [
    "expressions",
    "powers",
    "solving",
    "functions",
    "sequences",
    "exponentials",
    "logarithms",
    "trig",
  ],
  analysis: ["derivative", "integral"],
  geometry: ["planimetry", "stereometry"],
  data: ["combinatorics", "probability", "statistics"],
} as const satisfies Partial<Record<Word, readonly Word[]>>;
export type Table = (typeof tableGroups)[keyof typeof tableGroups][number];
export const tableKeys = Object.values(tableGroups).flat();
export function isTable(key: string): key is Table {
  return tableKeys.some((t) => t === key);
}

// Stable textbook reading ids, independent of language, route and display order.
// Each row forms one subsection. The heading is a textbook chapter number,
// a translated course title, or the title of a single lesson.
type Section = readonly [number | string | null, ...number[]];
export const sections: Record<Table, Section[]> = {
  numbers: [
    ["Натуральные числа", 1, 2, 3],
    ["Делимость чисел", 21, 22],
    ["Рациональные числа", 29, 30, 31],
  ],
  fractions: [
    ["Обыкновенные дроби", 4, 6, 23, 5, 25, 24],
    ["Десятичные дроби", 7, 8, 9],
    [2, 10, 11, 26, 27, 28],
  ],
  expressions: [
    [3, 40, 41, 42],
    [4, 59, 61],
  ],
  powers: [
    ["Степени", 62, 63],
    [5, 64, 65, 97],
  ],
  solving: [
    [8, 43, 44, 45, 66, 67, 68],
    [9, 78, 80],
    [10, 60],
    [11, 79],
    [12, 100],
    [13, 101],
    [20, 48, 49, 83],
  ],
  functions: [
    [22, 46, 47, 98, 82],
    [23, 81, 99],
  ],
  sequences: [[21, 84, 85]],
  exponentials: [
    [14, 119, 121],
    [15, 120],
  ],
  logarithms: [
    [null, 122],
    [16, 123],
    [17, 124],
  ],
  trig: [
    [7, 102, 105],
    [18, 103],
    [19, 104],
  ],
  derivative: [
    [24, 106, 109, 107],
    [25, 108],
  ],
  integral: [[26, 125, 126, 127]],
  combinatorics: [[27, 128, 129]],
  probability: [
    [null, 86],
    [null, 130],
  ],
  statistics: [
    [null, 12],
    [null, 87],
  ],
  planimetry: [
    [29, 13, 14, 15, 16, 38, 39, 50, 51],
    [30, 52, 54, 55, 56, 72, 76, 92, 93],
    [31, 74, 75],
    [32, 53],
    [33, 69, 17, 19, 71, 70, 77],
    [34, 18],
    [35, 34, 35, 94, 57, 58],
    [42, 36, 37, 88, 89],
    [43, 90, 91],
    [44, 32, 33, 73, 95, 96],
  ],
  stereometry: [
    [36, 110, 111, 112, 113, 114, 115, 116],
    [37, 20, 131, 132],
    [38, 133, 134],
    [39, 135],
    [40, 136],
    [41, 137, 138, 139],
    [42, 117],
    [43, 118],
  ],
};

type Location = {
  table: Table;
  section: string;
  heading: string | null;
  order: number;
};
// The course spreads triangles across congruence, areas, similarity and trigonometry.
// Include related lessons in topic filters without moving their original cards.
const topicReadings: Record<string, readonly number[]> = {
  triangles: [52, 53, 54, 55, 56, 72, 74, 75, 76, 92, 93],
  quadrilaterals: [17, 19, 69, 70, 71, 77],
  circle: [34, 35, 57, 58, 89, 94],
  areas: [19, 35, 69, 71, 73, 76, 77, 94],
  perimeter: [17, 18, 19, 34, 52, 69, 77],
  angles: [15, 16, 50, 51, 52, 58],
  lines: [38, 39, 50, 51],
  similarity: [32, 33, 72, 73, 96],
  coordinates: [36, 37, 88, 89, 90, 95, 96],
  vectors: [90, 91, 118],
  vectors3: [90, 91, 117, 118],
  prism: [20, 131, 132],
  pyramid: [113, 133, 134],
  fractions: [4, 5, 6, 23, 24, 25],
  natural: [1, 2, 3, 21, 22],
  percent: [10, 11, 12, 26],
  ratio: [26, 27, 28, 32, 33],
  powers: [62, 63, 97],
  roots: [64, 65, 97, 100, 101],
  quadratic: [66, 67, 68, 79, 81, 82],
  parabola: [66, 67, 81, 82, 83, 99],
  systems: [48, 49, 80, 83],
  inequalities: [78, 79, 80, 99, 101, 104, 120, 124],
  probability: [12, 86, 87, 128, 129, 130],
  combinations: [86, 128, 129, 130],
};
export function relatedReading(group: string, id: number) {
  const topic =
    group === "planimetry-52"
      ? "triangles"
      : group.startsWith("/school/")
        ? group.split("/").at(-1)
        : undefined;
  return !!topic && !!topicReadings[topic]?.includes(id);
}
const schoolIndex = new Map<number, Location>();
for (const table of tableKeys) {
  for (const [heading, ...ids] of sections[table]) {
    for (const id of ids) {
      schoolIndex.set(id, {
        table,
        section: table + "-" + ids[0],
        heading:
          typeof heading === "number" ? chapterInfo(heading).title : heading,
        order: schoolIndex.size,
      });
    }
  }
}
const university: Partial<Record<string, Table>> = {
  functions: "functions",
  sequences: "sequences",
  derivative: "derivative",
  differential: "derivative",
  mean: "derivative",
  hospital: "derivative",
  taylor: "derivative",
  extrema: "derivative",
  graph: "functions",
  primitive: "integral",
  methods: "integral",
  rational: "integral",
  trig: "integral",
  radicals: "integral",
};
export function placement(
  lesson: Lesson,
  area: string,
  group: string,
  t: (s: string) => string,
) {
  if (lesson.school) {
    const id = numberOf(lesson.school);
    const loc = schoolIndex.get(id)!;
    return {
      ...loc,
      heading: t(loc.heading ?? lesson.title),
      related: id === 75 ? ("trig" as const) : undefined,
    };
  }
  const table = university[lesson.id];
  return table
    ? { table, section: area, heading: group, order: -1, related: undefined }
    : undefined;
}

// Split only top-level equalities. In particular, a subscript like i=1 in a sum
// must stay inside its original TeX expression.
export function splitEquation(math: string) {
  const [left, right, ...rest] = math.split("=");
  return (
    !!left &&
    !!right &&
    !rest.length &&
    !/\\(?:quad|left|right|begin|iff|Rightarrow|Longrightarrow)/.test(math) &&
    left.split("{").length === left.split("}").length
  );
}
