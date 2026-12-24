import { useEffect, useRef, useState, useMemo, type ReactNode } from "react";
import type { Language } from "../i18n/language";
import { numberOf } from "../school/readings";
import { Formula } from "../lesson/Formula";
import type { Entry } from "./catalog";
import { tableKeys, type Table } from "./tables";
import { labels } from "./labels";
import "./formulaSheet.css";

export const sheetText = {
  uk: [
    "Довідкові матеріали",
    "Таблиця квадратів від 10 до 49",
    "Десятки",
    "Одиниці",
    "Список",
  ],
  ru: [
    "Справочные материалы",
    "Таблица квадратов от 10 до 49",
    "Десятки",
    "Единицы",
    "Список",
  ],
  en: ["Reference sheet", "Squares from 10 to 49", "Tens", "Units", "List"],
  de: [
    "Formelsammlung",
    "Quadratzahlen von 10 bis 49",
    "Zehner",
    "Einer",
    "Liste",
  ],
};
const digits = Array.from({ length: 10 }, (_, i) => i);
function Squares({ lang }: { lang: Language }) {
  const [, title, tens, units] = sheetText[lang];
  return (
    <div className="squareChart">
      <h3>{title}</h3>
      <div>
        <table aria-label={title}>
          <thead>
            <tr>
              <th rowSpan={2} scope="col">
                {tens}
              </th>
              <th colSpan={10} scope="colgroup">
                {units}
              </th>
            </tr>
            <tr>
              {digits.map((d) => (
                <th key={d} scope="col">
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4].map((t) => (
              <tr key={t}>
                <th scope="row">{t}</th>
                {digits.map((d) => {
                  const n = 10 * t + d;
                  return (
                    <td key={d} title={n + "² = " + n * n}>
                      {n * n}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Start with the familiar algebra identities, using stable school reading IDs.
const lead = [41, 66, 99, 67, 62, 122, 84, 85];
function arrange(entries: Entry[], lang: Language, filter?: Table) {
  const l = labels(lang);
  const groups = new Map<string, Map<string, Entry[]>>();
  for (const key of ["expressions" as const, ...tableKeys])
    groups.set(l(key), new Map());
  const ordered = [...entries].sort((a, b) => rank(a) - rank(b));
  function rank(e: Entry) {
    const index = e.unit.school ? lead.indexOf(numberOf(e.unit.school)) : -1;
    return index >= 0
      ? index
      : lead.length + (e.school ? (e.location?.order ?? 10000) : 10001);
  }
  for (const e of ordered) {
    const table = filter ?? e.location?.table;
    const heading = table ? l(table) : e.group;
    if (!groups.has(heading)) groups.set(heading, new Map());
    const group = groups.get(heading)!;
    const block = e.path + "|" + e.title;
    if (!group.has(block)) group.set(block, []);
    group.get(block)!.push(e);
  }
  return [...groups].filter(([, g]) => g.size);
}
type Props = {
  table?: Table;
  entries: Entry[];
  lang: Language;
  selected: string;
  select: (id: string) => void;
  star: (e: Entry) => ReactNode;
  showSquares: boolean;
};

// Typeset a few formulas per frame when several lessons appear together.
const waiting = new Map<() => void, number>();
let frame = 0;
function typeset() {
  let count = 0;
  for (const [show, formulas] of waiting) {
    if (count && count + formulas > 6) break;
    count += formulas;
    waiting.delete(show);
    show();
  }
  frame = waiting.size ? requestAnimationFrame(typeset) : 0;
}

// Defer typesetting until a lesson approaches the visible part of the sheet.
function Block({
  entries,
  selected,
  select,
  star,
}: Pick<Props, "entries" | "selected" | "select" | "star">) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const active = !!selected && entries.some((e) => e.id === selected);
  useEffect(() => {
    if (ready) return;
    const show = () => setReady(true);
    const observer = new IntersectionObserver(
      (items) => {
        if (!items.some((i) => i.isIntersecting)) return;
        waiting.set(show, entries.length);
        frame ||= requestAnimationFrame(typeset);
      },
      { rootMargin: "500px" },
    );
    observer.observe(ref.current!);
    return () => {
      observer.disconnect();
      waiting.delete(show);
    };
  }, [ready]);
  useEffect(() => {
    if (!ready && !active) return;
    // Shrink moderately long equations. Keep very long ones scrollable at a legible size.
    const block = ref.current!;
    const resize = new ResizeObserver(() => {
      const lines = block.querySelectorAll<HTMLElement>(".katex-display");
      const scales = Array.from(lines, (line) => {
        const width = line.closest("button")!.clientWidth - 12;
        return width ? Math.max(0.8, Math.min(1, width / line.offsetWidth)) : 1;
      });
      lines.forEach((line, i) => {
        if (scales[i] !== Number(line.style.zoom || 1))
          line.style.zoom = String(scales[i]);
      });
    });
    resize.observe(block);
    return () => resize.disconnect();
  }, [ready, active, entries]);
  return (
    <div className="sheetBlock" ref={ref}>
      <h4>{entries[0].title}</h4>
      {ready || active ? (
        entries.map((e) => (
          <div className="sheetLine" data-entry={e.id} key={e.id}>
            <button
              className="sheetPick"
              title={e.title}
              aria-current={selected === e.id}
              onClick={() => select(e.id)}
            >
              <Formula value={e.math} />
              {e.condition && <Formula value={e.condition} />}
            </button>
            {star(e)}
          </div>
        ))
      ) : (
        <div style={{ height: entries.length * 40 }} />
      )}
    </div>
  );
}
export function FormulaSheet({
  entries,
  lang,
  table,
  showSquares,
  ...controls
}: Props) {
  const groups = useMemo(
    () => arrange(entries, lang, table),
    [entries, lang, table],
  );
  return (
    <div className="formulaSheet">
      <h2>{sheetText[lang][0]}</h2>
      {showSquares && <Squares lang={lang} />}
      {groups.map(([name, lessons]) => (
        <section key={name}>
          <h3>{name}</h3>
          <div className="sheetColumns">
            {[...lessons].map(([path, rows]) => (
              <Block key={path} entries={rows} {...controls} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
