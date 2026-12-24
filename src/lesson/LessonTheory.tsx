import { memo, useMemo, Fragment, useLayoutEffect, useRef } from "react";
import { BookOpenText, ChevronDown } from "lucide-react";
import { topics, useApp, type Lesson } from "../app/model";
import "../app/lessons";
import { catalog, type Entry } from "../encyclopedia/catalog";
import { labels } from "../encyclopedia/labels";
import { reading } from "../school/readings";
import { SchoolOriginal } from "../sources/Original";
import { Formula } from "./Formula";
import { firstOf, useGradual } from "../app/gradual";
import { furtherTheory } from "../school/furtherTheory";
import {
  IntegralTable,
  tabulatedIntegrals,
  isHyperbolicIntegral,
} from "./IntegralTable";
import { equationPair, referenceRows } from "./theoryRows";
import "./theory.css";

type Translate = ReturnType<typeof labels>;
const headingsForSchool = {
  uk: "Таблиця первісних",
  ru: "Таблица первообразных",
  en: "Table of antiderivatives",
  de: "Tabelle der Stammfunktionen",
};
const headings = {
  uk: [
    "Таблиця формул",
    "Вираз",
    "Результат",
    "Таблиця похідних",
    "Властивості інтеграла",
  ],
  ru: [
    "Таблица формул",
    "Выражение",
    "Результат",
    "Таблица производных",
    "Свойства интеграла",
  ],
  en: [
    "Formula table",
    "Expression",
    "Result",
    "Table of derivatives",
    "Integral properties",
  ],
  de: [
    "Formeltabelle",
    "Ausdruck",
    "Ergebnis",
    "Ableitungstabelle",
    "Integrationsregeln",
  ],
};

function TableRow({
  entry: e,
  last,
  l,
}: {
  entry: Entry;
  last?: Entry;
  l: Translate;
}) {
  const pair = equationPair(e.math);
  return (
    <Fragment>
      {e.description && e.description !== last?.description && (
        <tr>
          <td colSpan={2} className="rowNote">
            {e.description}
          </td>
        </tr>
      )}
      <tr className="ruleLine">
        {pair && (
          <td>
            <Formula value={pair[0]} />
          </td>
        )}
        <td colSpan={pair ? 1 : 2}>
          {pair && <span className="equalMark">=</span>}
          <Formula value={pair ? pair[1] : e.math} />
          {e.condition && (
            <div className="ruleCondition">
              <Formula value={e.condition} />
            </div>
          )}
        </td>
      </tr>
      {(e.proof || e.example) && (
        <tr>
          <td colSpan={2} className="rowExtras">
            {e.proof && (
              <details>
                <summary>
                  {l("proof")}
                  <ChevronDown />
                </summary>
                {e.reasoning && <p>{l(e.reasoning)}</p>}
                {e.proof.map((step) => (
                  <Formula key={step} value={step} />
                ))}
              </details>
            )}
            {e.example && (
              <details>
                <summary>
                  {l("example")}
                  <ChevronDown />
                </summary>
                <Formula value={e.example} />
              </details>
            )}
          </td>
        </tr>
      )}
    </Fragment>
  );
}

// Put the result under the expression where they don't fit side by side.
function stackLong(table: HTMLTableElement, from = 0) {
  const rows = Array.from(
    table.querySelectorAll<HTMLTableRowElement>(".ruleLine"),
  )
    .slice(from)
    .filter((row) => row.cells.length === 2);
  rows.forEach((row) => row.classList.remove("stackedRule"));
  const long = rows.filter((row) =>
    Array.from(row.querySelectorAll(".formula")).some(
      (el) => el.scrollWidth > el.clientWidth + 1,
    ),
  );
  long.forEach((row) => row.classList.add("stackedRule"));
}
const rowsPerFrame = 2;
function RuleTable({
  groups,
  l,
  text,
  caption,
}: {
  groups: Map<string, Entry[]>;
  l: Translate;
  text: string[];
  caption: string;
}) {
  const ref = useRef<HTMLTableElement>(null);
  const lists = Array.from(groups.values());
  const shown = useGradual(lists.flat().length, rowsPerFrame);
  const parts = firstOf(lists, shown);
  useLayoutEffect(() => {
    const table = ref.current!;
    let width = -1;
    function fit() {
      if (!table.isConnected || !table.clientWidth) return;
      width = table.clientWidth;
      stackLong(table);
    }
    const observer = new ResizeObserver(() => {
      if (table.clientWidth !== width) fit();
    });
    observer.observe(table);
    fit();
    document.fonts.addEventListener("loadingdone", fit);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", fit);
    };
  }, [groups]);
  useLayoutEffect(() => {
    if (shown > rowsPerFrame) stackLong(ref.current!, shown - rowsPerFrame);
  }, [shown]);
  const hasPairs = lists.some((rows) => rows.some((e) => equationPair(e.math)));
  return (
    <div className="lessonReference ruleTable">
      <table ref={ref}>
        <caption>{caption}</caption>
        {hasPairs && (
          <thead>
            <tr>
              <th scope="col">{text[1]}</th>
              <th scope="col">{text[2]}</th>
            </tr>
          </thead>
        )}
        {Array.from(
          groups.keys(),
          (title, k) =>
            parts[k].length > 0 && (
              <tbody key={title}>
                {(title !== l("formula") || groups.size > 1) && (
                  <tr>
                    <th scope="rowgroup" colSpan={2}>
                      {title}
                    </th>
                  </tr>
                )}
                {parts[k].map((entry, i) => (
                  <TableRow
                    key={entry.id}
                    entry={entry}
                    last={parts[k][i - 1]}
                    l={l}
                  />
                ))}
              </tbody>
            ),
        )}
      </table>
    </div>
  );
}

function LessonTheory({ lesson }: { lesson: Lesson }) {
  const lang = useApp((s) => s.lang);
  const t = useApp((s) => s.text);
  const notes = useApp((s) => s.notes);
  const theory = useApp((s) => s.theory);
  const l = useMemo(() => labels(lang), [lang]);
  const { school } = lesson;
  const primitive = !school && lesson.id === "primitive";
  const source = school && reading(school);
  const { groups, pages, hyperbolic } = useMemo(() => {
    const entries = catalog(topics, t, l, lesson);
    const groups = new Map<string, Entry[]>();
    const pages = new Set(source?.theory);
    const hyperbolic: Entry[] = [];
    if (source)
      for (const item of entries)
        if (item.kind !== "symbol") pages.add(item.source.printed);
    for (const item of referenceRows(
      entries,
      lesson.theory,
      source?.extension,
    )) {
      if (primitive && isHyperbolicIntegral(item.math)) {
        hyperbolic.push(item);
        continue;
      }
      if (primitive && tabulatedIntegrals.has(item.math)) continue;
      const title = item.title === item.lesson ? l(item.kind) : item.title;
      const rows = groups.get(title) ?? [];
      rows.push(item);
      groups.set(title, rows);
    }
    return { groups, pages, hyperbolic };
  }, [lesson, source, l, t, primitive]);
  const extras = source ? furtherTheory[source.id] : undefined;
  const pageNumbers = Array.from(
    new Set([...pages, ...(extras?.map((section) => section.page) ?? [])]),
  );
  if (!school && !groups.size && !primitive) return null;
  const text = headings[lang];
  const caption =
    source?.id === 125
      ? headingsForSchool[lang]
      : primitive
        ? text[4]
        : lesson.id === "derivative" || source?.id === 106 || source?.id === 109
          ? text[3]
          : text[0];
  return (
    <div className="lessonTheory">
      {source && school && (
        <>
          <div className="nativeText">
            <small>
              <BookOpenText /> {t(lesson.title)}
            </small>
            <p>{theory[source.id]}</p>
          </div>
          <div className="bookStudy">
            <small>{t("Как применять")}</small>
            <p>{notes[lesson.title]}</p>
            <Formula value={source.extension} />
          </div>
        </>
      )}
      {primitive && <IntegralTable lang={lang} hyperbolic={hyperbolic} />}
      {extras?.map(({ page, title, math }) => (
        <div className="theoryBlock" key={page}>
          <small>{title[lang]}</small>
          {math.map((line) => (
            <Formula key={line} value={line} />
          ))}
        </div>
      ))}
      {groups.size > 0 && (
        <RuleTable groups={groups} l={l} text={text} caption={caption} />
      )}
      {school && <SchoolOriginal pages={pageNumbers} />}
    </div>
  );
}

export default memo(LessonTheory);
