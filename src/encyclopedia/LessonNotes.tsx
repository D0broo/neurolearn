import { useState } from "react";
import { BookOpen, FileText } from "lucide-react";
import { useApp, read } from "../app/model";
import { reading } from "../school/readings";
import { schoolOffsets } from "../school/books";
import { editionPage, courseBooks, spread } from "../sources/books";
import { Formula } from "../lesson/Formula";
import type { Entry } from "./catalog";
import { labels } from "./labels";

function lessonSources(e: Entry) {
  const { unit, source, path } = e;
  const result = [source];
  if (unit.school) {
    for (const printed of reading(unit.school).theory) {
      const book = printed >= 362 ? "schoolGeometry" : "schoolAlgebra";
      result.push({ book, printed, page: printed - schoolOffsets[book] });
    }
  } else {
    result.push({
      book: courseBooks(path).lecture,
      page: unit.refs.lecture,
      printed: unit.refs.lecture,
    });
    for (const printed of unit.refs.reading ?? [])
      result.push({ book: "problems", page: spread(printed), printed });
  }
  return result.filter(
    (s, i) =>
      result.findIndex((r) => r.book === s.book && r.printed === s.printed) ===
      i,
  );
}
export function LessonNotes({ e }: { e: Entry }) {
  const { notes, theory, text: t, lang } = useApp();
  const l = labels(lang);
  const [opened, set] = useState(false),
    [index, choose] = useState(0);
  const { unit } = e,
    source = unit.school ? reading(unit.school) : null,
    example = unit.examples[index];
  const lines = unit.school
    ? [unit.school.rule, theory[source!.id], notes[unit.title]]
    : [...unit.theory, ...unit.proof];
  return (
    <div className="refNotes">
      <div className="refPages">
        {lessonSources(e).map(({ book, page, printed }, i) => (
          <button
            key={book + printed}
            className="refSource"
            onClick={() => read(book, page, undefined, undefined, printed)}
          >
            {i === 0 && (
              <>
                <FileText />
                {l("textbook")}
              </>
            )}{" "}
            {book === "problems" ? "Дубовик · " : null}
            {l("page")}{" "}
            {book === "analysis" ? editionPage(book, page, lang) : printed}
          </button>
        ))}
      </div>
      <details onToggle={(ev) => set(ev.currentTarget.open)}>
        <summary>
          <BookOpen />
          {l("details")} · {e.lesson}
        </summary>
        {opened && (
          <>
            {lines.map((s, i) =>
              !s ||
              s === "$" + e.math ||
              t(s) === e.description ? null : s.startsWith("$") ? (
                <Formula key={i} value={s.slice(1)} />
              ) : (
                <p key={i}>{t(s)}</p>
              ),
            )}
            {source && source.extension !== e.math && (
              <Formula value={source.extension} />
            )}
            <h3>{l("watch")}</h3>
            <p>{t(unit.caution)}</p>
            <h3>{l("worked")}</h3>
            {source ? (
              <>
                <button
                  className="refSource"
                  onClick={() => {
                    const book =
                      source.page >= 362 ? "schoolGeometry" : "schoolAlgebra";
                    read(book, source.page - schoolOffsets[book]);
                  }}
                >
                  <FileText />
                  {l("page")} {source.page} {source.ref && " · № " + source.ref}
                </button>
                {source.math.map((value, i) => (
                  <Formula key={i} value={value} />
                ))}
              </>
            ) : (
              example && (
                <>
                  <div className="refVariants">
                    {unit.examples.map((ex, i) => (
                      <button
                        key={i}
                        aria-pressed={index === i}
                        onClick={() => choose(i)}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                  <p>{t(example.goal)}</p>
                  <Formula value={example.problem} />
                  {example.working.map(([title, math], i) => (
                    <div key={i}>
                      <p>{t(title)}</p>
                      <Formula value={math} />
                    </div>
                  ))}
                  <Formula value={example.answer} />
                </>
              )
            )}
          </>
        )}
      </details>
    </div>
  );
}
