import { BookOpenText } from "lucide-react";
import { encyclopediaTitle } from "../encyclopedia/title";
import { ModeBar, CourseMenu } from "../school/School";
import { LanguagePicker } from "./LanguagePicker";
import { memo, useDeferredValue, useLayoutEffect, useMemo } from "react";
import { Settings } from "../app/Settings";
import { useMedia } from "../app/useMedia";
import { openMap, leaveMap } from "../app/model";
import { MaterialsButton } from "../sources/MaterialsButton";
import {
  books,
  bookIds,
  functionalExercise,
  type BookId,
} from "../sources/books";
import { read } from "../app/model";
import { LiquidKey } from "../app/LiquidKey";
import { whenIdle } from "../app/idle";
import { KeyIcon } from "../app/KeyIcon";
import {
  ChevronRight,
  Search,
  X,
  ArrowUpRight,
  LockKeyhole,
  Waypoints,
  Layers3,
  CornerDownLeft,
  BookOpen,
  Compass,
  Settings2,
  Network,
  Menu,
  House,
  FlaskConical,
} from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { go, panel, sections, topics, useApp, useText } from "../app/model";
const Library = lazy(() => import("../sources/Library"));
const LessonLab = lazy(() => import("../lesson/labs/LessonLab"));
const SchoolLab = lazy(() => import("../school/SchoolLab"));
const SurfaceLab = lazy(() => import("../lesson/surfaces/SurfaceLab"));
function IndexMark() {
  return (
    <svg
      className="indexMark"
      aria-hidden
      viewBox="0 0 18 18"
      fill="currentColor"
    >
      {Array.from({ length: 9 }, (_, i) => (
        <rect
          key={i}
          width="4"
          height="4"
          x={1 + (i % 3) * 6}
          y={1 + Math.floor(i / 3) * 6}
        />
      ))}
    </svg>
  );
}
function NavigationLinks({ mobile = false }: { mobile?: boolean }) {
  const { path, school, lang } = useApp();
  const t = useText();
  const settings = t("Настройки атмосферы|Налаштування атмосфери");
  return (
    <>
      {mobile && path !== "/" && (
        <LiquidKey onClick={() => go("/")}>
          <House />
          {t("На главную|На головну")}
        </LiquidKey>
      )}
      {path !== "/encyclopedia" && (
        <LiquidKey
          className="navbtn refKey"
          aria-label={encyclopediaTitle[lang]}
          title={encyclopediaTitle[lang]}
          onClick={() => go("/encyclopedia")}
        >
          <BookOpenText />
          {mobile && <span>{encyclopediaTitle[lang]}</span>}
        </LiquidKey>
      )}
      {!path.endsWith("/lab") && (
        <LiquidKey
          className="navbtn labEntry"
          title={t("Лаборатория|Лабораторія")}
          aria-label={t("Лаборатория|Лабораторія")}
          onClick={() => go(school ? "/school/lab" : "/lab")}
        >
          <FlaskConical />
          {mobile && <span>{t("Лаборатория|Лабораторія")}</span>}
        </LiquidKey>
      )}
      {!path.endsWith("/map") && (
        <LiquidKey
          className="navbtn networkKey"
          title={t("Карта знаний|Карта знань")}
          aria-label={t("Карта знаний|Карта знань")}
          onClick={openMap}
        >
          <Network />
          <span>{t("Карта знаний|Карта знань")}</span>
        </LiquidKey>
      )}
      <LiquidKey
        className="navbtn contentsBtn"
        onClick={() => panel("menu")}
        aria-label={t("Оглавление|Зміст")}
        aria-haspopup="dialog"
      >
        <IndexMark />
        <span>{t("Оглавление|Зміст")}</span>
      </LiquidKey>
      {mobile && <MaterialsButton />}
      {!mobile && <SearchKey />}
      <LiquidKey
        className="navbtn preferencesKey"
        title={settings}
        aria-label={settings}
        aria-haspopup="dialog"
        onClick={() => panel("settings")}
      >
        <Settings2 />
        {mobile && <span>{settings}</span>}
      </LiquidKey>
      <LanguagePicker mobile={mobile} />
    </>
  );
}
function SearchKey() {
  const t = useText();
  return (
    <LiquidKey
      className="navbtn search"
      onClick={() => panel("search")}
      aria-label={t("Поиск|Пошук")}
      aria-haspopup="dialog"
    >
      <KeyIcon name="search" />
      <span>{t("Поиск|Пошук")}</span>
      <kbd>Ctrl K</kbd>
    </LiquidKey>
  );
}
export function Header() {
  const { path, school, section, topic, lesson, lang } = useApp();
  const t = useText();
  const bar = useRef<HTMLElement>(null);
  const compact = useMedia(
    "(max-width: 740px), (max-width: 960px) and (max-height: 510px)",
  );
  const navigation = useApp((s) => s.panel === "navigation");
  useEffect(() => {
    if (!compact && navigation) panel(null);
  }, [compact, navigation]);
  useEffect(() => {
    const sync = () => bar.current?.classList.toggle("scrolled", scrollY > 4);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("language", lang);
    document.title =
      path === "/encyclopedia"
        ? encyclopediaTitle[lang] + " · NeuroLearn"
        : t(
            path.endsWith("/lab")
              ? "Лаборатория|Лабораторія"
              : path.endsWith("/map")
                ? "Карта знаний|Карта знань"
                : lesson?.title ||
                  topic?.title ||
                  section?.title ||
                  "Мозг|Мозок",
          ) + " · NeuroLearn";
  }, [lang, path]);
  const parent =
    school && !topic
      ? "Школа"
      : path === "/lab" || path === "/encyclopedia"
        ? "На главную|На головну"
        : path.endsWith("/map")
          ? "Назад"
          : lesson
            ? "К карте уроков|До карти уроків"
            : topic
              ? section!.title
              : "К разделам|До розділів";
  return (
    <header
      ref={bar}
      data-compact={compact}
      data-lab={path.endsWith("/lab")}
      data-level={path === "/school" || path === "/" || path.endsWith("/lab")}
    >
      <div className="wrap mast">
        <button
          aria-label="NeuroLearn"
          className="brand"
          onClick={() => go(school ? "/school" : "/")}
        >
          <svg viewBox="0 0 36 32" fill="currentColor" aria-hidden>
            {[
              "001101100",
              "011101110",
              "110101011",
              "111101111",
              "101101101",
              "111101111",
              "011101110",
              "001000100",
            ].map((row, y) =>
              Array.from(
                row,
                (v, x) =>
                  v === "1" && (
                    <rect
                      key={x + "-" + y}
                      x={x * 4}
                      y={y * 4}
                      width="3.55"
                      height="3.55"
                    />
                  ),
              ),
            )}
          </svg>
          <span>
            Neuro<span>Learn</span>
          </span>
        </button>
        {path === "/" || path === "/school" || path.endsWith("/lab") ? (
          <ModeBar />
        ) : (
          <div className={lesson ? "closeRow" : "parentLink"}>
            <button
              className="trailBack"
              aria-label={t("Назад")}
              title={t(parent)}
              onClick={() =>
                path.endsWith("/map")
                  ? leaveMap()
                  : go(
                      school && topic && !lesson
                        ? section!.path
                        : path.slice(0, path.lastIndexOf("/")) || "/",
                    )
              }
            >
              <KeyIcon name="back" />
              <span>{t(parent)}</span>
            </button>
          </div>
        )}
        <div className="headActions">
          {compact ? (
            <>
              <SearchKey />
              <LiquidKey
                className="navbtn burgerKey"
                aria-haspopup="dialog"
                aria-expanded={navigation}
                aria-label={t("Меню")}
                onClick={() => panel("navigation")}
              >
                <Menu />
              </LiquidKey>
            </>
          ) : (
            <NavigationLinks />
          )}
        </div>
      </div>
    </header>
  );
}
function Contents() {
  const { section, path, url } = useApp();
  const t = useText();
  const [area, choose] = useState(section ?? sections[0]);
  const [chosen, select] = useState(url);
  const active =
    area.entries.find(([u]) => u === chosen && topics[u]) ??
    area.entries.find(([u]) => topics[u]);
  const topic = active ? topics[active[0]] : null;
  return (
    <>
      <div className="disciplines">
        {sections.map((s, i) => (
          <LiquidKey
            key={s.path}
            aria-pressed={area === s}
            onClick={() => choose(s)}
          >
            <span>0{i + 1}</span>
            {t(s.title)}
          </LiquidKey>
        ))}
      </div>
      <div className="indexBody">
        <div className="topicRail">
          <div className="railMeta">
            <small>
              {t("Темы|Теми")}　/　0{area.entries.length}
            </small>
            <button className="toSphere" onClick={() => go(area.path)}>
              <Compass />
              {t("К сфере|До сфери")} <ArrowUpRight />
            </button>
          </div>
          {sections.map((s) => (
            <div hidden={area !== s} key={s.path}>
              {s.entries.map(([u, name], i) => (
                <button
                  key={u}
                  className="entry"
                  aria-pressed={u === active?.[0]}
                  disabled={!topics[u]}
                  onClick={() => select(u)}
                >
                  <span className="entryId">0{i + 1}</span>
                  <span>{t(name)}</span>
                  {topics[u] ? (
                    <ChevronRight />
                  ) : (
                    <LockKeyhole aria-label={t("Позже|Згодом")} />
                  )}
                </button>
              ))}
            </div>
          ))}
        </div>
        {active && topic ? (
          <div className="lessonRail" key={active[0]}>
            <div className="topicHead">
              <div>
                <small>
                  {t("Уроки")}　/　0{topic.lessons.length}
                </small>
                <h3>{t(topic.title)}</h3>
              </div>
              <LiquidKey className="frostAction" onClick={() => go(active[0])}>
                <Waypoints />
                {t("Карта|Мапа")}
              </LiquidKey>
            </div>
            {topic.lessons.map((lesson, i) => {
              const target = active[0] + "/" + lesson.id;
              return (
                <button
                  className="sub"
                  key={target}
                  onClick={() => go(target)}
                  aria-current={path === target ? "page" : undefined}
                >
                  <span className="lessonNum">0{i + 1}</span>
                  <span>{t(lesson.title)}</span>
                  <small>
                    {t(
                      area.path === "/functional"
                        ? "Глава|Розділ"
                        : "Лекция|Лекція",
                    )}{" "}
                    {lesson.lecture.split(" ")[0]}
                  </small>
                  <ArrowUpRight />
                </button>
              );
            })}
          </div>
        ) : (
          <div className="future">
            <div className="symbols" aria-hidden>
              Δ　Σ　λ
            </div>
            <h3>{t("Уроки в разработке|Уроки в розробці")}</h3>
            <LiquidKey className="frostAction" onClick={() => go(area.path)}>
              {t("Открыть раздел|Відкрити розділ")}
              <ArrowUpRight />
            </LiquidKey>
          </div>
        )}
      </div>
    </>
  );
}
const clean = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u0308]/g, "")
    .replace(/[’‘ʼ`']/g, "")
    .replaceAll("∞", "infty")
    .replaceAll("→", "to")
    .replaceAll("ε", "epsilon")
    .replaceAll("δ", "delta")
    .replaceAll("tg", "tan")
    .replace(/frac|left|right|[\s\\{}_^/()]/g, "");
type Text = (value: string) => string;
const buildIndex = (t: Text) => {
  const rows = sections
    .flatMap((s) => [
      { path: s.path, title: s.title, body: () => "" },
      ...s.entries.flatMap(([p, title]) => [
        { path: p, title, body: () => t(topics[p]?.title || "") },
        ...(topics[p]?.lessons ?? []).map((l) => ({
          path: p + "/" + l.id,
          title: l.title,
          body: () =>
            JSON.stringify(l, (_, value) =>
              typeof value === "string" && /[а-яёіїєґ]/i.test(value)
                ? value + " " + t(value)
                : value,
            ),
        })),
      ]),
    ])
    .concat(
      bookIds.flatMap((id) =>
        books[id].chapters.map((ch) => ({
          path: "pdf:" + id + ":" + ch.page,
          title: ch.title,
          body: () => t(books[id].title),
        })),
      ),
    );
  const index: {
    path: string;
    title: string;
    names: string[];
    tokens: string;
  }[] = [];
  // Adds a few rows and tells whether any are left.
  function extend(count = Infinity) {
    for (const { path, title, body } of rows.splice(0, count))
      index.push({
        path,
        title,
        names: (t(title) + "|" + title)
          .split("|")
          .map((part) => clean(part.replace(/^\d+(?:\.\d+)*\s*·\s*/, ""))),
        tokens: clean(t(title) + " " + title + " " + body()),
      });
    return rows.length > 0;
  }
  return { index, extend };
};
function follow(path: string) {
  if (path.startsWith("pdf:")) {
    const [, id, page] = path.split(":");
    read(id as BookId, Number(page));
  } else go(path);
}
type Found = { title: string; path: string; depth: number; disabled: boolean };
const Result = memo(function Result({
  result: r,
  index,
  focused,
  point,
}: {
  result: Found;
  index: number;
  focused: boolean;
  point: (index: number) => void;
}) {
  const t = useText();
  return (
    <button
      className="entry"
      data-focus={focused}
      disabled={r.disabled}
      onClick={() => follow(r.path)}
      onPointerMove={() => {
        if (!r.disabled) point(index);
      }}
    >
      {r.depth === 4 ? (
        <BookOpen />
      ) : r.depth === 3 ? (
        <Waypoints />
      ) : (
        <Layers3 />
      )}
      <span>
        {t(r.title)}
        {r.depth === 1 && (
          <em className="bookMatch">
            {t(books[r.path.split(":")[1] as BookId].title)}
          </em>
        )}
      </span>
      <small>
        {r.depth === 1
          ? "PDF"
          : r.disabled
            ? t("Позже|Згодом")
            : r.depth === 4
              ? t("Урок")
              : r.depth === 3
                ? t("Тема")
                : t("Раздел|Розділ")}
      </small>
      {r.disabled ? (
        <LockKeyhole />
      ) : focused ? (
        <CornerDownLeft />
      ) : (
        <ArrowUpRight />
      )}
    </button>
  );
});
// The index covers every lesson. Build it once per language.
let indexed:
  ({ t: Text; full: boolean } & ReturnType<typeof buildIndex>) | undefined;
const searchIndex = (t: Text, full: boolean) => {
  if (indexed?.t !== t || indexed.full !== full)
    indexed = { t, full, ...buildIndex(t) };
  return indexed;
};
let texts = false;
export const loadTexts = () =>
  import("../app/lessons").then(() => {
    texts = true;
  });
export const warmSearch = () =>
  loadTexts().then(() =>
    whenIdle(() => searchIndex(useApp.getState().text, true).extend(4)),
  );
function SearchPanel() {
  const t = useText();
  const [full, setFull] = useState(texts);
  useEffect(() => {
    if (!full)
      loadTexts().then(
        () => setFull(true),
        () => {},
      );
  }, [full]);
  const [q, set] = useState("");
  const [cursor, point] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const current = useApp((s) => s.url);
  const { index, extend } = searchIndex(t, full);
  extend();
  const results = useMemo(() => {
    const term = clean(q);
    const matches = index
      .filter(
        (x) => (term || !x.path.startsWith("pdf:")) && x.tokens.includes(term),
      )
      .map((x) => ({
        title: x.title,
        path: x.path,
        relevance: !term
          ? 0
          : x.names.includes(term)
            ? 2
            : x.names.some((n) => n.includes(term))
              ? 1
              : 0,
        depth: x.path.split("/").length,
        disabled: x.path.split("/").length === 3 && !topics[x.path],
      }))
      .filter((x) => term || !x.disabled)
      .sort(
        (a, b) =>
          Number(a.disabled) - Number(b.disabled) ||
          b.relevance - a.relevance ||
          (!term
            ? Number(b.path.startsWith(current + "/")) -
              Number(a.path.startsWith(current + "/"))
            : 0) ||
          b.depth - a.depth,
      );
    const exercise = functionalExercise(q);
    if (exercise) {
      const path = "pdf:functional:" + exercise.page;
      const match = matches.findIndex((r) => r.path === path);
      if (match !== -1) matches.splice(match, 1);
      matches.unshift({
        path,
        title:
          t("Упражнение|Вправа") +
          " № " +
          exercise.number +
          " · " +
          t("с. ") +
          exercise.page,
        depth: 1,
        disabled: false,
        relevance: 3,
      });
    }
    return matches;
  }, [q, current, index, t]);
  // The visible rows appear at once and the rest follow.
  const settled = useDeferredValue(results, []) === results;
  const usable = results.filter((x) => !x.disabled).length;
  function move(delta: number) {
    if (!usable) return;
    const next = (cursor + usable + delta) % usable;
    point(next);
    list.current?.children[next]?.scrollIntoView({ block: "nearest" });
  }
  return (
    <>
      <div className="query">
        <Search />
        <input
          aria-label={t("Поиск|Пошук")}
          autoComplete="off"
          placeholder={t(
            "Тема, формула или № упражнения|Тема, формула або № вправи",
          )}
          value={q}
          onChange={(e) => {
            set(e.target.value);
            point(0);
            list.current?.scrollTo(0, 0);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && usable) {
              e.preventDefault();
              follow(results[cursor].path);
            }
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              move(e.key === "ArrowDown" ? 1 : -1);
            }
          }}
        />
        {q ? (
          <button
            aria-label={t("Очистить|Очистити")}
            onClick={(e) => {
              set("");
              point(0);
              list.current?.scrollTo(0, 0);
              e.currentTarget.parentElement?.querySelector("input")?.focus();
            }}
          >
            <X />
          </button>
        ) : (
          <kbd>Ctrl K</kbd>
        )}
      </div>
      <div className="resultsHead">
        <small>
          {q
            ? t("Результаты|Результати")
            : t("Быстрый переход|Швидкий перехід")}
        </small>
        <small aria-live="polite">
          {String(results.length).padStart(2, "0")}
        </small>
      </div>
      <div className="results" ref={list}>
        {results.slice(0, settled ? undefined : 12).map((r, i) => (
          <Result
            key={r.path}
            result={r}
            index={i}
            focused={!r.disabled && cursor === i}
            point={point}
          />
        ))}
        {!results.length && (
          <p className="nothing">{t("Ничего не найдено|Нічого не знайдено")}</p>
        )}
      </div>
      <div className="keys">
        <kbd>↑ ↓</kbd>
        {t("Выбрать|Вибрати")} <kbd>Enter</kbd>
        {t("Открыть|Відкрити")} <kbd>Esc</kbd>
        {t("Закрыть|Закрити")}
      </div>
    </>
  );
}
export function Drawer() {
  const { lesson, school } = useApp();
  const mode = useApp((s) => s.panel),
    t = useText();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.code === "KeyK" &&
        !ref.current?.closest("[inert]")
      ) {
        e.preventDefault();
        panel("search");
        ref.current?.querySelector("input")?.focus();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useLayoutEffect(() => {
    const el = ref.current!;
    if (!mode) {
      el.close();
      return;
    }
    if (!el.open) {
      // Stop native PageDown or touch inertia before making the lesson inert.
      for (const region of document.querySelectorAll<HTMLElement>(
        ".study, .mapScroll",
      ))
        region.scrollTo({ top: region.scrollTop, behavior: "instant" });
      el.showModal();
    }
    el.scrollTo(0, 0);
    if (mode === "search") el.querySelector("input")?.focus();
    else el.querySelector<HTMLButtonElement>(".dismiss")?.focus();
  }, [mode]);
  return (
    <dialog
      ref={ref}
      aria-labelledby="drawerTitle"
      className={
        mode === "surface" && lesson?.school
          ? "schoolExperiment"
          : school && (mode === "menu" || mode === "search")
            ? "schoolMenu"
            : mode || ""
      }
      onCancel={() => panel(null)}
      onClick={(e) => {
        if (e.target === ref.current) panel(null);
      }}
    >
      {mode === "surface" ? (
        <Suspense
          fallback={
            <div id="drawerTitle" className="p-8">
              {t("Загрузка модели…|Завантаження моделі…")}
            </div>
          }
        >
          {lesson?.school ? (
            <SchoolLab />
          ) : lesson?.id === "surfaces" ? (
            <SurfaceLab />
          ) : (
            lesson && <LessonLab key={lesson.id} id={lesson.id} />
          )}
        </Suspense>
      ) : mode === "library" ? (
        <Suspense
          fallback={
            <div id="drawerTitle" className="p-8">
              {t("Открываю книгу…|Відкриваю книгу…")}
            </div>
          }
        >
          <Library />
        </Suspense>
      ) : (
        mode && (
          <div className="inside">
            <div className="drawerHead">
              <div>
                <small>
                  NeuroLearn　/　{school ? t("Школа") : t("1 курс")}
                </small>
                <h2 id="drawerTitle">
                  {mode === "navigation"
                    ? t("Меню")
                    : mode === "settings"
                      ? t("Атмосфера")
                      : mode === "menu"
                        ? t("Оглавление|Зміст")
                        : t("Поиск|Пошук")}
                </h2>
              </div>
              {mode === "menu" && <MaterialsButton menu />}
              {!school && mode === "menu" && (
                <LiquidKey className="shortcut" onClick={() => panel("search")}>
                  <Search />
                  {t("Поиск|Пошук")}
                </LiquidKey>
              )}
              <LiquidKey
                className="dismiss"
                onClick={() => panel(null)}
                aria-label={t("Закрыть|Закрити")}
              >
                <X />
              </LiquidKey>
            </div>
            {mode === "navigation" ? (
              <nav className="mobileNav" aria-labelledby="drawerTitle">
                <NavigationLinks mobile />
              </nav>
            ) : mode === "settings" ? (
              <Settings />
            ) : school ? (
              <CourseMenu search={mode === "search"} />
            ) : mode === "menu" ? (
              <Contents />
            ) : (
              <SearchPanel />
            )}
          </div>
        )
      )}
    </dialog>
  );
}
