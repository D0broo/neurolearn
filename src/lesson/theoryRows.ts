import { numberOf } from "../school/readings";
import type { Entry } from "../encyclopedia/catalog";

// Only split a single, top-level equality. A matrix, a chain of equalities,
// or a statement with hypotheses must stay together.
export function equationPair(math: string) {
  const [left, right, ...other] = math.split("=");
  if (
    !left ||
    !right ||
    other.length ||
    /\\(?:begin|end|iff|implies|Rightarrow|Leftarrow|Longrightarrow|Leftrightarrow|Longleftrightarrow|text|quad|qquad|substack)|[,;:<>]/.test(
      math.replaceAll("\\,", ""),
    )
  )
    return;
  if (
    left.split("{").length !== left.split("}").length ||
    left.includes("\\left") !== left.includes("\\right")
  )
    return;
  if (left.length > 42 || right.length > 68) return;
  return [left, right] as const;
}

export function referenceRows(
  entries: Entry[],
  theory: string[],
  extension?: string,
) {
  const seen = new Set(
    theory.filter((line) => line.startsWith("$")).map((line) => line.slice(1)),
  );
  if (extension) seen.add(extension);
  const rules = entries.filter((e) => e.kind !== "symbol");
  const extra = rules.filter((e) => !seen.has(e.math) || e.proof || e.example);
  const selected = extra.length < 2 && rules.length >= 2 ? rules : extra;
  const school = entries[0]?.unit.school;
  const id = school && numberOf(school);
  if (id !== 106 && id !== 125) return selected;
  // The school derivative reference stores independent rules in aligned arrays.
  // Other lessons use the same environment for multi-step derivations.
  return selected.flatMap((e) => {
    const match =
      id === 106 && e.math.match(/^\\begin\{aligned\}(.+)\\end\{aligned\}$/);
    const lines = match
      ? match[1].replaceAll("&", "").split(/\\\\|,\\qquad /)
      : [e.math];
    return lines.map((line, i) => {
      const [math, condition] = line.split(/,\\quad\s*(?=[^=]+$)/);
      return {
        ...e,
        id: e.id + "-" + i,
        math,
        condition: condition ?? e.condition,
      };
    });
  });
}
