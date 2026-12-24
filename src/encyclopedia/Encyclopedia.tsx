import {
  Fragment,
  useDeferredValue,
  useMemo,
  useState,
  useEffect,
  useRef,
} from "react";
import {
  List,
  BookOpenText,
  Search,
  X,
  Star,
  LibraryBig,
  Sigma,
  Pi,
  BookMarked,
  WholeWord,
  ChartSpline,
  BookOpen,
  ArrowUpRight,
  Copy,
  Check,
  ChevronLeft,
  GraduationCap,
  School,
  TriangleRight,
  SquareFunction,
  Blocks,
  Hash,
  Percent,
  Variable,
  Radical,
  Equal,
  ChartNoAxesCombined,
  ListOrdered,
  Superscript,
  ChartNoAxesGantt,
  Shapes,
  Box,
  Shuffle,
  Dices,
  ChartColumn,
  ChevronDown,
  LayoutGrid,
  ArrowRight,
} from "lucide-react";
import {
  splitEquation,
  tableGroups,
  isTable,
  tableKeys,
  type Table,
} from "./tables";
import { topics, go, useApp } from "../app/model";
import "../app/lessons";
import { useMedia } from "../app/useMedia";
import { whenIdle } from "../app/idle";
import { viewReady } from "../app/ready";
import { LiquidKey } from "../app/LiquidKey";
import { Formula } from "../lesson/Formula";
import { catalog, match, type Entry } from "./catalog";
import { labels, type Word } from "./labels";
import { encyclopediaTitle } from "./title";
import { Curve } from "./Curve";
import { Quadrilateral, RightTriangle } from "./Quadrilateral";
import { Angles } from "./Angles";
import { numberOf } from "../school/readings";
import { relatedReading } from "./tables";
import { schoolOffsets } from "../school/books";
import { read } from "../app/model";
import { LessonNotes } from "./LessonNotes";
import "./encyclopedia.css";
import { FormulaSheet, sheetText } from "./FormulaSheet";

const filters = {
  all: LibraryBig,
  stars: Star,
  formula: Sigma,
  theorem: BookMarked,
  axiom: BookOpenText,
  definition: WholeWord,
  symbol: Pi,
  school: School,
  uni: GraduationCap,
};
const tableIcons = {
  numbers: Hash,
  fractions: Percent,
  expressions: Variable,
  powers: Radical,
  solving: Equal,
  functions: ChartNoAxesCombined,
  sequences: ListOrdered,
  exponentials: Superscript,
  logarithms: ChartNoAxesGantt,
  derivative: ChartSpline,
  integral: SquareFunction,
  trig: TriangleRight,
  planimetry: Shapes,
  stereometry: Box,
  combinatorics: Shuffle,
  probability: Dices,
  statistics: ChartColumn,
} satisfies Record<Table, typeof Sigma>;
const primary = Object.keys(filters) as (keyof typeof filters)[];
type Filter = keyof typeof filters | Table;
const keys: Filter[] = [...primary, ...tableKeys];
const starKey = "neurolearn:encyclopedia:favorites";
function saved(): string[] {
  try {
    const items = JSON.parse(localStorage.getItem(starKey) ?? "[]");
    if (Array.isArray(items)) return items.filter((x) => typeof x === "string");
  } catch {}
  return [];
}
function fits(e: Entry, key: Filter, stars: string[]) {
  if (isTable(key))
    return e.location?.table === key || e.location?.related === key;
  switch (key) {
    case "all":
      return true;
    case "stars":
      return stars.includes(e.id);
    case "school":
      return e.school;
    case "uni":
      return !e.school;
    case "formula":
      return !!e.location || e.kind !== "symbol";
    default:
      return e.kind === key;
  }
}
function inGroup(e: Entry, key: Filter, group: string) {
  if (!group) return true;
  if (key === "formula" && isTable(group)) return fits(e, group, []);
  if (e.unit.school && relatedReading(group, numberOf(e.unit.school)))
    return true;
  return sectionFor(e, key).id === group;
}
function sectionFor(e: Entry, key: Filter) {
  if ((isTable(key) || key === "school") && e.location)
    return { id: e.location.section, label: e.location.heading };
  return { id: e.path.slice(0, e.path.lastIndexOf("/")), label: e.group };
}
function openExample(printed: number) {
  const book = printed >= 362 ? "schoolGeometry" : "schoolAlgebra";
  read(book, printed - schoolOffsets[book]);
}
function Detail({
  e,
  l,
  back,
  star,
  table,
  jump,
}: {
  table: Filter;
  jump: (table: Table) => void;
  e: Entry;
  l: (key: Word) => string;
  back: () => void;
  star: React.ReactNode;
}) {
  const related =
    !isTable(table) || e.location?.related === table
      ? e.location?.table
      : e.location?.related;
  const [copy, set] = useState<"ok" | "manual" | null>(null);

  return (
    <div className="refDetail" data-plot={!!e.model}>
      <div className="refTools">
        <button className="refBack" onClick={back}>
          <ChevronLeft />
          {l("back")}
        </button>
        <span>{l(e.kind)}</span>
        <button
          title={l("copy")}
          aria-label={l("copy")}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(e.math);
              set("ok");
              setTimeout(() => set(null), 1500);
            } catch {
              set("manual");
            }
          }}
        >
          {copy === "ok" ? <Check /> : <Copy />}
        </button>
        {star}
      </div>
      <h2>{e.title}</h2>
      <div className="refMain">
        <Formula value={e.math} />
        {e.condition && <Formula value={e.condition} />}
      </div>
      {copy === "manual" && (
        <textarea
          aria-label="LaTeX"
          autoFocus
          onFocus={(evt) => evt.target.select()}
          readOnly
          value={e.math}
        />
      )}
      {e.description && <p>{e.description}</p>}
      {e.shape === "rightTriangle" ? (
        <RightTriangle />
      ) : (
        e.shape && <Quadrilateral shape={e.shape} />
      )}
      {e.proof && (
        <div className="refNotes refProof">
          <details>
            <summary>
              <BookMarked />
              {l("proof")}
            </summary>
            {e.reasoning && <p>{l(e.reasoning)}</p>}
            {e.proof.map((step) => (
              <Formula key={step} value={step} />
            ))}
          </details>
        </div>
      )}
      {(e.model || e.example) && (
        <div className="refExample">
          <h3>
            {l("example")}{" "}
            {e.examplePage && (
              <button onClick={() => openExample(e.examplePage!)}>
                {l("page")} {e.examplePage}
                <ArrowUpRight />
              </button>
            )}
          </h3>
          {e.model ? (
            <Curve model={e.model} integral={e.kind === "integral"} />
          ) : (
            <Formula value={e.example!} />
          )}
        </div>
      )}
      {e.kind === "trig" && e.unit.school?.chapter === 7 && (
        <Angles initial={Number(e.math.match(/(\d+)\^\\circ/)?.[1] ?? 45)} />
      )}
      <LessonNotes e={e} />
      {related && (
        <button className="refRelated" onClick={() => jump(related)}>
          {l("alsoIn")} · {l(related)} <ArrowRight />
        </button>
      )}
      <div className="refLinks">
        <h3>{l(e.school ? "school" : "uni")}</h3>
        <strong>{e.lesson}</strong>
        <div>
          <LiquidKey onClick={() => go(e.path)}>
            <BookOpen />
            {l("lesson")}
          </LiquidKey>
          <LiquidKey
            aria-pressed="true"
            onClick={() =>
              go(e.path + (e.path.endsWith("/surfaces") ? "#3d" : "#lab"))
            }
          >
            <Blocks />
            {l("model")}
          </LiquidKey>
        </div>
      </div>
    </div>
  );
}
const firstRows = 32,
  firstScreen = 8;
type Translate = (value: string) => string;
let built: { t: Translate; all: Entry[] } | undefined;
function entriesFor(t: Translate, l: (key: Word) => string) {
  if (built?.t === t) return built.all;
  const all = catalog(topics, t, l);
  built = { t, all };
  // Prepare the search words between frames, before the first letter is typed.
  let i = 0;
  whenIdle(() => {
    for (const end = i + 20; i < end; i++)
      void (all[i]?.terms, all[i]?.expression);
    return i < all.length;
  });
  return all;
}
export default function Encyclopedia() {
  const lang = useApp((s) => s.lang),
    t = useApp((s) => s.text);
  const l = useMemo(() => labels(lang), [lang]);
  const all = useMemo(() => entriesFor(t, l), [t, l]);
  const [initial] = useState(() => new URLSearchParams(location.search));
  const [q, setQuery] = useState(initial.get("q") ?? "");
  const [key, setFilter] = useState<Filter>(
    () => keys.find((k) => k === initial.get("tab")) ?? "all",
  );
  const [selected, select] = useState(initial.get("id") ?? "");
  const [stars, update] = useState(saved);
  const [storageError, warn] = useState(false);
  const [limit, more] = useState(firstRows),
    [shown, show] = useState(1);
  const small = useMedia("(max-width: 930px)");
  const compact = useMedia("(max-width: 680px)");
  const [menu, openMenu] = useState(false);
  useEffect(() => {
    if (!compact) openMenu(false);
  }, [compact]);
  const trigger = useRef<HTMLButtonElement>(null);
  const [group, groupBy] = useState(() => {
    const previous = initial.get("topic") ?? "";
    if ((isTable(key) || key === "school") && previous.startsWith("/school/")) {
      const entry = all.find(
        (e) =>
          fits(e, key, stars) &&
          e.path.startsWith(previous + "/") &&
          (!initial.has("unit") || e.path === initial.get("unit")),
      );
      return entry?.location?.section ?? "";
    }
    return previous;
  });
  const [unit, filterUnit] = useState(initial.get("unit") ?? "");
  const scope = useMemo(() => {
    const subset = all.filter((e) => fits(e, key, stars));
    if (isTable(key) || key === "school") {
      const position = (e: Entry) =>
        e.location?.related === key ? Infinity : (e.location?.order ?? 0);
      subset.sort((a, b) => position(a) - position(b));
    }
    return subset;
  }, [all, stars, key]);
  const options = useMemo(() => {
    const groups = new Map<string, string>(),
      lessons = new Map<string, string>(),
      subtopics = new Map<string, string>();
    for (const e of scope) {
      const area = sectionFor(e, key);
      const prefix =
        key === "school" && e.location
          ? l(e.location.table) + " · "
          : isTable(key) && e.school
            ? ""
            : l(e.school ? "school" : "uni") + " · ";
      groups.set(area.id, prefix + area.label);
      if (inGroup(e, key, group)) {
        lessons.set(e.path, e.lesson);
        if (group && e.title !== e.lesson && !subtopics.has(e.title))
          subtopics.set(e.title, e.id);
      }
    }
    return {
      groups:
        isTable(key) || key === "school"
          ? groups
          : new Map([...groups].sort((a, b) => a[1].localeCompare(b[1], lang))),
      lessons,
      subtopics: new Map([...subtopics].map(([title, id]) => [id, title])),
    };
  }, [scope, key, l, group, lang]);
  useEffect(() => {
    if (
      group &&
      !(key === "formula" && isTable(group)) &&
      !options.groups.has(group)
    )
      groupBy("");
    else if (unit && !options.lessons.has(unit) && !options.subtopics.has(unit))
      filterUnit("");
  }, [options, unit, group]);
  const results = useMemo(
    () =>
      match(
        scope.filter(
          (e) =>
            inGroup(e, key, group) &&
            (!unit ||
              e.path === unit ||
              e.title === options.subtopics.get(unit)),
        ),
        q,
      ),
    [q, scope, key, group, unit, options],
  );
  // Typesetting is slow, most of all for the first formulas of a visit,
  // so a list grows by a few rows per frame.
  const rows = Math.min(limit, results.length);
  useEffect(() => {
    if (shown >= rows) return;
    const frame = requestAnimationFrame(() =>
      show(shown + (shown < firstScreen ? 1 : 4)),
    );
    return () => cancelAnimationFrame(frame);
  }, [shown, rows]);
  const scopeLabel = l(
    isTable(key) || key === "school" ? "allSections" : "topics",
  );
  const counts = useMemo(
    () =>
      Object.fromEntries(
        keys.map((k) => [k, all.filter((e) => fits(e, k, stars)).length]),
      ),
    [all, stars],
  );
  const current = results.find((e) => e.id === selected) ?? results[0];
  const [listMode, setListMode] = useState(initial.get("view") === "list");
  const sheet = key === "formula" && !listMode;
  // On a first visit the article waits for the first rows.
  const detail = !!current && ((!small && !sheet) || current.id === selected);
  // Making the list inert restyles all its formulas, so the menu opens first.
  const covered = useDeferredValue(menu);
  const viewLabel = sheetText[lang][sheet ? 4 : 0];
  const list = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  useEffect(viewReady, []);
  useEffect(() => {
    if (!menu) return;
    const escape = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") {
        openMenu(false);
        trigger.current?.focus();
      }
    };
    const outside = (ev: PointerEvent) => {
      if (
        ev.target instanceof Element &&
        !ev.target.closest(".refRail,.refMenu")
      )
        openMenu(false);
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
    };
  }, [menu]);
  useEffect(() => {
    const selectedTab = document.querySelector(
      '.refRail [aria-pressed="true"]',
    );
    selectedTab?.scrollIntoView({ inline: "nearest", block: "nearest" });
  }, [key, menu]);
  useEffect(() => {
    const query = new URLSearchParams();
    if (key === "formula" && listMode) query.set("view", "list");
    if (key !== "all") query.set("tab", key);
    if (q) query.set("q", q);
    if (group) query.set("topic", group);
    if (unit) query.set("unit", unit);
    if (selected) query.set("id", selected);
    if (location.pathname === "/encyclopedia")
      history.replaceState(
        history.state,
        "",
        location.pathname + (query.size ? "?" + query : ""),
      );
  }, [selected, q, key, group, unit, listMode]);
  useEffect(() => {
    if (list.current) list.current.scrollTop = 0;
  }, [key, q, group, unit, sheet]);
  useEffect(() => {
    if (!initial.has("id")) return;
    const idx = results.findIndex((e) => e.id === initial.get("id"));
    if (idx >= 0) {
      more(Math.max(idx + 1, firstRows));
      show(idx + 1);
      requestAnimationFrame(() =>
        list.current
          ?.querySelector("[aria-current=true]")
          ?.scrollIntoView({ block: "nearest" }),
      );
    }
  }, [initial]);
  function choose(k: Filter) {
    if (menu) trigger.current?.focus();
    openMenu(false);
    setFilter(k);
    groupBy("");
    filterUnit("");
    query("");
  }
  function query(s: string) {
    setQuery(s);
    more(firstRows);
    show(firstScreen);
    select("");
  }
  function star(e: Entry) {
    const liked = stars.includes(e.id);
    return (
      <button
        className="refStar"
        aria-pressed={liked}
        aria-label={l("stars") + " · " + e.title}
        title={l("stars")}
        onClick={() => {
          const items = liked
            ? stars.filter((id) => id !== e.id)
            : [...stars, e.id];
          update(items);
          if (liked && key === "stars") select("");
          try {
            localStorage.setItem(starKey, JSON.stringify(items));
            warn(false);
          } catch {
            warn(true);
          }
        }}
      >
        <Star fill={liked ? "currentColor" : "none"} />
      </button>
    );
  }
  function tab(k: Filter) {
    const Icon = isTable(k) ? tableIcons[k] : filters[k];
    return (
      <button
        key={k}
        data-filter={k}
        aria-pressed={key === k}
        onClick={() => choose(k)}
      >
        <Icon />
        <span>{l(k)}</span>
        <b>{counts[k]}</b>
      </button>
    );
  }
  return (
    <section
      className="refShell"
      data-sheet={sheet}
      data-detail={small && detail}
    >
      <div className="refHead">
        <h1>
          <BookOpenText />
          {encyclopediaTitle[lang]}
        </h1>
        <div className="refSearch">
          <Search />
          <input
            ref={search}
            type="text"
            placeholder={l("search") + "…"}
            aria-label={l("search")}
            value={q}
            onChange={(e) => query(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") query("");
              if (e.key === "Enter" && current) select(current.id);
            }}
          />
          {q ? (
            <button
              aria-label={l("reset")}
              onClick={() => {
                query("");
                search.current?.focus();
              }}
            >
              <X />
            </button>
          ) : (
            ["∫", "∑", "√", "π", "∞"].map((s) => (
              <button
                key={s}
                onClick={() => {
                  query(q + s);
                  search.current?.focus();
                }}
              >
                {s}
              </button>
            ))
          )}
        </div>
      </div>
      <div className="refGrid">
        <button
          ref={trigger}
          className="refMenu"
          aria-controls="refRail"
          aria-expanded={menu}
          onClick={() => openMenu(!menu)}
        >
          <LayoutGrid />
          {l("catalogMenu")}
          <span>{l(key)}</span>
          <b>{results.length}</b>
          <ChevronDown />
        </button>
        <nav
          id="refRail"
          className="refRail"
          data-open={menu}
          aria-label={encyclopediaTitle[lang]}
        >
          {primary.map(tab)}
          <label className="refTableTitle">
            <LayoutGrid />
            {l("tables")} <b>{tableKeys.length}</b>
            <ChevronDown />
            <select
              value={isTable(key) ? key : ""}
              aria-label={l("tables")}
              onChange={(ev) => choose(ev.target.value as Table)}
            >
              <option value="" disabled>
                {l("tables")}
              </option>
              {Object.entries(tableGroups).map(([title, items]) => (
                <optgroup
                  key={title}
                  label={l(title as keyof typeof tableGroups)}
                >
                  {items.map((k) => (
                    <option key={k} value={k}>
                      {l(k)}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          {Object.entries(tableGroups).map(([title, items]) => (
            <div className="refTableGroup" key={title}>
              <h3>{l(title as keyof typeof tableGroups)}</h3>
              {items.map(tab)}
            </div>
          ))}
        </nav>
        <div className="refIndex" inert={compact && covered}>
          {storageError && <div role="alert">{l("warning")}</div>}
          <div className="refLabel">
            <span>{l(key)}</span>
            <output>{results.length}</output>
          </div>
          <div className="refScope">
            <select
              aria-label={scopeLabel}
              value={group}
              onChange={(ev) => {
                groupBy(ev.target.value);
                filterUnit("");
                query("");
              }}
            >
              <option value="">{scopeLabel}</option>
              {key === "formula" && (
                <optgroup label={l("tables")}>
                  {tableKeys.map((k) => (
                    <option key={k} value={k}>
                      {l(k)}
                    </option>
                  ))}
                </optgroup>
              )}
              {[...options.groups].map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
            <select
              aria-label={l("lessons")}
              value={unit}
              onChange={(ev) => {
                filterUnit(ev.target.value);
                query("");
              }}
            >
              <option value="">{l("lessons")}</option>
              {options.subtopics.size > 0 && (
                <optgroup label={l("topics")}>
                  {[...options.subtopics].map(([id, title]) => (
                    <option key={id} value={id}>
                      {title}
                    </option>
                  ))}
                </optgroup>
              )}
              {[...options.lessons].map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
            {key === "formula" && (
              <button
                className="sheetToggle"
                title={viewLabel}
                aria-label={viewLabel}
                onClick={() => {
                  select("");
                  setListMode(!listMode);
                  show(firstScreen);
                }}
              >
                {sheet ? <List /> : <BookOpenText />}
              </button>
            )}
          </div>
          <div className="refRows" ref={list}>
            {sheet && current ? (
              <FormulaSheet
                table={isTable(group) ? group : undefined}
                entries={results}
                lang={lang}
                select={select}
                selected={selected}
                star={star}
                showSquares={!q.trim() && !group && !unit}
              />
            ) : (
              <>
                {results.slice(0, Math.min(shown, limit)).map((e, i) => (
                  <Fragment key={e.id}>
                    {(isTable(key) || key === "school") &&
                      !group &&
                      !unit &&
                      !q.trim() &&
                      (i === 0 ||
                        sectionFor(results[i - 1], key).id !==
                          sectionFor(e, key).id) && (
                        <h3 className="refSection">
                          {options.groups.get(sectionFor(e, key).id)}
                        </h3>
                      )}
                    <div
                      className="refRow"
                      aria-current={current === e && (!small || !!selected)}
                    >
                      <button
                        className="refSelect"
                        onClick={() => select(e.id)}
                      >
                        <span>{e.title}</span>
                        {isTable(key) && splitEquation(e.math) ? (
                          <div className="refEquation">
                            <Formula value={e.math.split("=")[0]} />
                            <span>=</span>
                            <Formula value={e.math.split("=")[1]} />
                          </div>
                        ) : (
                          <Formula value={e.math} />
                        )}
                      </button>
                      {star(e)}
                    </div>
                  </Fragment>
                ))}
                {results.length > limit && (
                  <button
                    className="refMore"
                    onClick={() => more(limit + firstRows)}
                  >
                    {l("more")} +{Math.min(firstRows, results.length - limit)}
                  </button>
                )}
              </>
            )}
            {!current && (
              <div className="refEmpty">
                {key === "stars" && !q ? (
                  <>
                    <Star />
                    {l("hint")}
                  </>
                ) : (
                  <>
                    <Search />
                    {l("empty")}
                    <LiquidKey onClick={() => choose("all")}>
                      {l("reset")}
                    </LiquidKey>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
        {detail && shown < Math.min(3, rows) ? null : detail ? (
          <Detail
            key={current.id}
            e={current}
            l={l}
            back={() => select("")}
            star={star(current)}
            table={key}
            jump={(k) => {
              choose(k);
              filterUnit(current.path);
              select(current.id);
            }}
          />
        ) : sheet ? null : (
          <div className="refBlank">
            <BookOpenText />
          </div>
        )}
      </div>
    </section>
  );
}
