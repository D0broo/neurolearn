import { useState, useRef, useEffect } from "react";
import { go, topics, panel, useApp, useText } from "../app/model";
import { LiquidKey } from "../app/LiquidKey";
import {
  BookOpen,
  GraduationCap,
  School,
  Search,
  ArrowUpRight,
  MoveRight,
} from "lucide-react";
import "./school.css";
import { branchesList, fields } from "./catalog";
export function ModeBar() {
  const { school, path } = useApp(),
    t = useText(),
    lab = path.endsWith("/lab");
  return (
    <nav className="modeBar" aria-label={t("Уровень обучения|Рівень навчання")}>
      <LiquidKey
        data-mode="school"
        aria-pressed={!!school}
        onClick={() => {
          if (!school) go(lab ? "/school/lab" : "/school");
        }}
      >
        <School />
        {t("Школа|Школа")}
      </LiquidKey>
      <LiquidKey
        data-mode="uni"
        aria-pressed={!school}
        onClick={() => {
          if (school) go(lab ? "/lab" : "/");
        }}
      >
        <GraduationCap />
        {t("Университет|Університет")}
      </LiquidKey>
    </nav>
  );
}
export function BranchNav({ url }: { url: string }) {
  const t = useText(),
    branch = branchesList.find((b) => b.entries.some(([u]) => u === url));
  const rail = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = rail.current,
      btn = el?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (el && btn)
      el.scrollLeft = btn.offsetLeft - (el.clientWidth - btn.clientWidth) / 2;
  }, [url]);
  if (!branch) return null;
  return (
    <nav
      ref={rail}
      className="branchNav qualityOptions wrap"
      aria-label={t(branch.title)}
    >
      {branch.entries.map(([u, v]) => (
        <LiquidKey key={u} aria-pressed={url === u} onClick={() => go(u)}>
          {t(v)}
        </LiquidKey>
      ))}
    </nav>
  );
}
export function SchoolFooter() {
  const t = useText();
  return (
    <div className="dock schoolDock">
      <LiquidKey className="primary" onClick={() => panel("menu")}>
        <BookOpen />
        {t("Все темы|Усі теми")}
        <ArrowUpRight size={16} />
      </LiquidKey>
    </div>
  );
}
export function SubjectNote({ entries }: { entries: [string, string][] }) {
  const t = useText();
  return (
    <span className="subjectNote">
      {t(entries[0][1])} <i /> {t(entries[1][1])}
    </span>
  );
}
export function CourseMenu({ search = false }) {
  const t = useText(),
    [value, set] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const q = value.toLocaleLowerCase().trim();
  useEffect(() => {
    if (search) input.current?.focus();
  }, [search]);
  const list = fields
    .flatMap((f) =>
      f.units.map((s) => ({
        ...s,
        parent: f.title,
        entries: s.entries.filter(([u, v]) =>
          [v, ...topics[u].lessons.map((l) => l.title), s.title, f.title].some(
            (x) => t(x).toLocaleLowerCase().includes(q),
          ),
        ),
      })),
    )
    .filter((s) => s.entries.length);
  return (
    <section className="courseList">
      <label>
        <Search size={18} />
        <input
          ref={input}
          type="search"
          value={value}
          onChange={(e) => set(e.target.value)}
          aria-label={t("Поиск|Пошук")}
          placeholder={t("Поиск|Пошук")}
        />
      </label>
      {list.map((s) => (
        <div key={s.path}>
          <button className="listTitle" onClick={() => go(s.path)}>
            <small>{t(s.parent)}</small>
            {t(s.title)} <ArrowUpRight size={17} />
          </button>
          {s.entries.map(([u, v]) => (
            <div key={u}>
              <button className="listItem" onClick={() => go(u)}>
                {t(v)}
                <MoveRight size={16} />
              </button>
              {q &&
                topics[u].lessons
                  .filter((l) => t(l.title).toLocaleLowerCase().includes(q))
                  .map((l) => (
                    <button
                      key={l.id}
                      className="lessonHit"
                      onClick={() => go(u + "/" + l.id)}
                    >
                      ↳ {t(l.title)}
                    </button>
                  ))}
            </div>
          ))}
        </div>
      ))}
      {!list.length && <p>{t("Ничего не найдено")}</p>}
    </section>
  );
}
