import { memo, useMemo, useState } from "react";
import { BookOpenText, ChevronDown } from "lucide-react";
import { topics, useApp, type Lesson } from "../app/model";
import { catalog, type Entry } from "../encyclopedia/catalog";
import { labels } from "../encyclopedia/labels";
import { reading } from "../school/readings";
import { SchoolOriginal } from "../sources/Original";
import { Formula } from "./Formula";
import { furtherTheory } from "../school/furtherTheory";
import "./theory.css";

type Translate = ReturnType<typeof labels>;
function Rule({
  entry,
  l,
  last,
}: {
  entry: Entry;
  l: Translate;
  last?: Entry;
}) {
  return (
    <div className="nativeRule">
      {entry.description && entry.description !== last?.description && (
        <p>{entry.description}</p>
      )}
      <Formula value={entry.math} />
      {entry.condition && (
        <div className="ruleDomain">
          <Formula value={entry.condition} />
        </div>
      )}
      {entry.proof && (
        <details>
          <summary>
            {l("proof")} <ChevronDown />
          </summary>
          {entry.reasoning && <p>{l(entry.reasoning)}</p>}
          {entry.proof.map((step) => (
            <Formula key={step} value={step} />
          ))}
        </details>
      )}
      {entry.example && (
        <div className="ruleExample">
          <small>{l("example")}</small>
          <Formula value={entry.example} />
        </div>
      )}
    </div>
  );
}

function RuleGroup({
  title,
  entries,
  fold,
  l,
}: {
  title: string;
  entries: Entry[];
  fold: boolean;
  l: Translate;
}) {
  const [expanded, setExpanded] = useState(false);
  const lines = () =>
    entries.map((entry, i) => (
      <Rule key={entry.id} entry={entry} last={entries[i - 1]} l={l} />
    ));
  if (!fold)
    return (
      <div className="theoryBlock">
        <small>{title}</small>
        {lines()}
      </div>
    );
  return (
    <details
      className="theoryBlock"
      onToggle={(ev) => setExpanded(ev.currentTarget.open)}
    >
      <summary>
        {title}
        <span>{entries.length}</span>
        <ChevronDown />
      </summary>
      {expanded && lines()}
    </details>
  );
}

function LessonTheory({ lesson }: { lesson: Lesson }) {
  const lang = useApp((s) => s.lang);
  const t = useApp((s) => s.text);
  const notes = useApp((s) => s.notes);
  const theory = useApp((s) => s.theory);
  const l = useMemo(() => labels(lang), [lang]);
  const { school } = lesson;
  const source = school && reading(school);
  const { groups, pages } = useMemo(() => {
    const entries = catalog(topics, t, l, lesson);
    const groups = new Map<string, Entry[]>();
    const pages = new Set(source?.theory);
    const seen = new Set(
      lesson.theory
        .filter((line) => line.startsWith("$"))
        .map((line) => line.slice(1)),
    );
    if (source) seen.add(source.extension);
    const append = (title: string, item: Entry) => {
      if (seen.has(item.math) && !item.proof && !item.example) return;
      seen.add(item.math);
      const rows = groups.get(title) ?? [];
      rows.push(item);
      groups.set(title, rows);
    };
    for (const item of entries) {
      if (item.kind === "symbol") continue;
      if (source) pages.add(item.source.printed);
      const title = item.title === item.lesson ? l(item.kind) : item.title;
      append(title, item);
    }
    return { groups, pages };
  }, [lesson, source, l, t]);
  const extras = source ? furtherTheory[source.id] : undefined;
  const pageNumbers = Array.from(
    new Set([...pages, ...(extras?.map((section) => section.page) ?? [])]),
  );
  if (!school && !groups.size) return null;
  const fold =
    groups.size > 3 || Array.from(groups.values()).some((g) => g.length > 7);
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
      {extras?.map(({ page, title, math }) => (
        <div className="theoryBlock" key={page}>
          <small>{title[lang]}</small>
          {math.map((line) => (
            <Formula key={line} value={line} />
          ))}
        </div>
      ))}
      {Array.from(groups, ([title, entries]) => (
        <RuleGroup
          key={title}
          title={title}
          entries={entries}
          fold={fold}
          l={l}
        />
      ))}
      {school && <SchoolOriginal pages={pageNumbers} />}
    </div>
  );
}

export default memo(LessonTheory);
