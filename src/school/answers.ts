import { examples, variants, type Unit } from "./course";

type Ratio = { top: bigint; bottom: bigint };

// Compare exact decimal and fractional answers, including e.g. 1 3/10.
// Only a single number is accepted. No user text is interpreted as math code.
export function readNumber(raw: string): Ratio | null {
  if (raw.length > 64) return null;
  const value = raw.trim().replaceAll("−", "-").replace(",", ".");
  const fraction = /^([+-]?)(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)$/.exec(value);
  if (fraction) {
    const [, sign, whole, part, denominator] = fraction;
    const bottom = BigInt(denominator);
    if (!bottom) return null;
    const top = BigInt(whole ?? 0) * bottom + BigInt(part);
    return { top: sign === "-" ? -top : top, bottom };
  }
  if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(value)) return null;
  const [integer, fractional = ""] = value.split(".");
  return {
    top: BigInt(integer + fractional),
    bottom: 10n ** BigInt(fractional.length),
  };
}

// Strip a single result label from the course's own KaTeX, never a condition
// or a second answer. Unsupported symbolic results stay intact for selection.
function numericResult(tex: string) {
  const match =
    /^(?:[^=,<>]+(?:=|\\approx))?(-?(?:\d+(?:\.\d+)?|\d*\\frac(?:\{\d+\}|\d)(?:\{\d+\}|\d)))(\^\\circ)?$/.exec(
      tex,
    );
  if (!match) return null;
  const text = match[1]
    .replace(/\\frac(\{\d+\}|\d)(\{\d+\}|\d)/, " $1/$2")
    .replace(/[{}]/g, "")
    .trim();
  const ratio = readNumber(text);
  return ratio ? { ratio, degree: !!match[2] } : null;
}
export function question(unit: Unit, index: number) {
  const n = variants[index + examples.length];
  const answer = unit.variant(n).answer;
  const scalar = numericResult(answer);
  if (scalar) return { type: "number" as const, ...scalar };

  // All choices are typeset from the same lesson. Vary their order without
  // moving them when the language or the open section changes.
  const alternatives = [
    ...new Set(variants.map((v) => unit.variant(v).answer)),
  ].filter((v) => v !== answer);
  const offset = (n + unit.chapter) % alternatives.length;
  const choices = [
    alternatives[offset],
    alternatives[(offset + 1) % alternatives.length],
  ];
  choices.splice((unit.chapter + index * 2 + unit.title.length) % 3, 0, answer);
  return { type: "choice" as const, choices, answer };
}
export function checkAnswer(test: ReturnType<typeof question>, entry: string) {
  if (test.type === "choice")
    return entry === test.answer ? "correct" : "retry";
  const value = readNumber(
    test.degree ? entry.trim().replace(/°$/, "") : entry,
  );
  if (!value) return "invalid";
  return value.top * test.ratio.bottom === test.ratio.top * value.bottom
    ? "correct"
    : "retry";
}
