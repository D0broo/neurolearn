import { reading } from "./readings";
import { pathFor } from "./catalog";
import type { Lesson } from "../app/model";
import { grades, routes } from "./grades";
import { schoolOffsets } from "./books";
import { syllabus, type DiagramKind } from "./syllabus";

export type Diagram = { kind: DiagramKind; values: number[] };
export type Unit = {
  chapter: number;
  title: string;
  rule: string;
  identity: string;
  note: string;
  goal: string;
  variant: (n: number) => {
    problem: string;
    steps: [string, string];
    answer: string;
    diagram: Diagram;
  };
};
export const examples = [2, 4, 6];
const exercises = [3, 5, 7, 8, 9];
export const variants = [...examples, ...exercises];
function makeLesson(
  unit: Unit,
  id: string,
  previous?: { unit: Unit; path: string },
): Lesson {
  const { rule, identity, title, note, goal, chapter, variant } = unit;
  const { math, page, ref } = reading(unit);
  const [problem, ...working] = math;
  const answer = working.pop()!;
  return {
    school: unit,
    id,
    title,
    lecture: String(chapter),
    source: String(page) + (ref ? " · " + ref : ""),
    goal,
    base: previous?.unit.rule ?? rule,
    prerequisite: previous
      ? {
          path: previous.path,
          title: previous.unit.title,
          identity: previous.unit.identity,
        }
      : undefined,
    theory: [rule, "$" + identity],
    caution: note,
    detailTitle: "Разбор на примере",
    proof: math.map((line) => "$" + line),
    problem,
    hint: note,
    steps: working.map((line) => ["", line, ""]),
    answer,
    examples: [],
    practice: exercises.map((n) => {
      const { problem, answer } = variant(n);
      return [goal, problem, answer, rule];
    }),
    refs: {
      lecture:
        reading(unit).theory[0] -
        (reading(unit).theory[0] >= 362
          ? schoolOffsets.schoolGeometry
          : schoolOffsets.schoolAlgebra),
      review: [],
      work: [],
      extra: [],
    },
  };
}
export function practiceSteps(unit: Unit, i: number) {
  return unit.variant(exercises[i]).steps;
}
// Prerequisites for the first lesson in each group. Each reference specifies
// the grade, the group (1–4 algebra, 5–8 geometry), and optionally the lesson.
type Reference = [number, number, number?];
const foundations: (Reference | null)[][] = [
  [null, [5, 1, 2], [5, 2], [5, 3], null, [5, 5], [5, 5], [5, 7]],
  [
    [5, 1, 2],
    [5, 2, 2],
    [5, 2],
    [5, 1],
    [6, 3],
    [5, 5],
    [6, 4],
    [5, 6],
  ],
  [
    [6, 4, 2],
    [6, 4, 2],
    [6, 7],
    [7, 2],
    [6, 8],
    [7, 5],
    [7, 6],
    [6, 6],
  ],
  [
    [7, 1, 3],
    [7, 1],
    [8, 2],
    [7, 2, 3],
    [7, 5],
    [6, 3],
    [8, 3],
    [5, 8],
  ],
  [
    [7, 2],
    [8, 4],
    [7, 3],
    [5, 2],
    [8, 7],
    [6, 7],
    [8, 7, 2],
    [6, 7],
  ],
  [
    [8, 3],
    [8, 3],
    [8, 7, 2],
    [7, 3],
    [7, 6],
    [6, 8],
    [8, 7],
    [9, 6],
  ],
  [
    [8, 2],
    [11, 1],
    [10, 4],
    [6, 1],
    [5, 8, 2],
    [11, 5],
    [6, 6, 2],
    [6, 6, 2],
  ],
];
function resolve([grade, group, index = 1]: Reference) {
  const subject = routes(grade)[group > 4 ? 1 : 0];
  const path = pathFor(subject.entries[(group - 1) % 4][0]) + "/" + index;
  return { unit: syllabus[grade - 5][group - 1][index - 1], path };
}
export const schoolTopics = Object.fromEntries(
  grades.flatMap((grade) =>
    routes(grade).flatMap((subject, s) =>
      subject.entries.map(([url, title], i) => {
        const group = s * 4 + i;
        const units = syllabus[grade - 5][group];
        const prior = foundations[grade - 5][group];
        let lessons: Lesson[] | undefined;
        return [
          pathFor(url),
          {
            title,
            description: units[0].rule,
            get lessons() {
              return (lessons ??= units.map((unit, j) =>
                makeLesson(
                  unit,
                  String(j + 1),
                  j
                    ? resolve([grade, group + 1, j])
                    : prior
                      ? resolve(prior)
                      : undefined,
                ),
              ));
            },
          },
        ] as const;
      }),
    ),
  ),
);
