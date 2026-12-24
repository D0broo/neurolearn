import { initialLanguage, loadLanguage } from "../i18n/language";
import { create } from "zustand";
import catalog from "../../content/catalog.json";
import { editionPage, type BookId } from "../sources/books";
import { fields, schoolRoute } from "../school/catalog";
import { schoolTopics, type Unit } from "../school/course";
export type Lesson = {
  school?: Unit;
  prerequisite?: { path: string; title: string; identity: string };
  goal: string;
  caution: string;
  detailTitle: string;
  examples: {
    goal: string;
    problem: string;
    hint: string;
    working: [string, string][];
    answer: string;
  }[];
  refs: {
    example?: number;
    focus?: {
      example: number;
      tasks: number | null;
      answers: number | null;
      title: string;
    };
    supplement?: number[];
    lecture: number;
    review: number[];
    work: number[];
    extra: number[];
    reading?: number[];
  };
  id: string;
  title: string;
  lecture: string;
  base: string;
  theory: string[];
  proof: string[];
  source: string;
  problem: string;
  hint: string;
  steps: [string, string, string][];
  answer: string;
  practice: [string, string, string, string][];
};
export type Topic = { title: string; description: string; lessons: Lesson[] };
const files = import.meta.glob<Topic>("../../content/*/*/topic.json", {
  query: "?outline",
  eager: true,
  import: "default",
});
export const topics = Object.fromEntries(
  Object.entries(files).map(([p, data]) => [
    p.split("content")[1].replace("/topic.json", ""),
    data,
  ]),
);
export const sections = Object.entries(catalog).map(([slug, s]) => {
  const path = "/" + slug;
  const entries: Record<string, string> = Object.fromEntries(
    Object.entries(s.topics).map(([k, v]) => [path + "/" + k, v]),
  );
  for (const [p, t] of Object.entries(topics))
    if (p.startsWith(path + "/")) entries[p] ??= t.title;
  return { path, title: s.title, entries: Object.entries(entries) };
});
Object.assign(topics, schoolTopics);
export const pilot = "/analysis/limits";
function route() {
  const requested = location.pathname.replace(/\/+$/, "") || "/";
  const path = schoolRoute(requested);
  if (path !== requested)
    history.replaceState(
      history.state,
      "",
      path +
        location.search +
        (location.hash === "#school" ? "" : location.hash),
    );
  const [, s, t, subject, group, unit] = path.split("/");
  const school = s === "school";
  const section = school
    ? fields.find((f) => f.path === "/school/" + t)
    : sections.find((f) => f.path === "/" + s);
  const url = school
    ? "/school/" + t + "/" + subject + "/" + group
    : "/" + s + "/" + t;
  const id = school ? unit : subject;
  const topic = topics[url];
  const lesson = topic?.lessons.find((l) => l.id === id);
  const state =
    path === "/encyclopedia"
      ? "ENCYCLOPEDIA"
      : path === "/lab" || path === "/school/lab"
        ? "LABORATORY"
        : path === "/map" || path === "/school/map"
          ? "KNOWLEDGE_MAP"
          : path === "/" || path === "/school"
            ? "BRAIN_OVERVIEW"
            : path === section?.path
              ? "PUZZLE_EXPLODED"
              : topic && path === url
                ? "NEURAL_GRAPH"
                : lesson && path === url + "/" + id
                  ? "LESSON_OVERLAY"
                  : null;
  return { school, path, section, topic, url, lesson, state };
}
type Panel =
  "navigation" | "settings" | "menu" | "search" | "library" | "surface" | null;
const labHash = () => ["#lab", "#3d"].includes(location.hash);
function initialPanel(): Panel {
  return route().state === "LESSON_OVERLAY" && labHash() ? "surface" : null;
}
const locale = await loadLanguage(initialLanguage);
export const useApp = create(() => ({
  ...route(),
  ...locale,
  panel: initialPanel(),
  surfaceExample: -1,
}));
// Turning pages should not render the underlying graph or lesson again.
export const useReading = create<{
  book: BookId;
  page: number;
  answerOf?: number;
  heading?: string;
}>(() => ({ book: "analysis", page: 1 }));
export function useText() {
  return useApp((s) => s.text);
}
export function panel(value: Panel) {
  if (useApp.getState().panel === "surface" && labHash()) {
    history.replaceState(
      history.state,
      "",
      location.pathname + location.search,
    );
  }
  useApp.setState({ panel: value });
}
export function openSurface(example = -1) {
  const hash = useApp.getState().lesson?.id === "surfaces" ? "#3d" : "#lab";
  history.replaceState(
    history.state,
    "",
    location.pathname + location.search + hash,
  );
  useApp.setState({ panel: "surface", surfaceExample: example });
}
export function read(
  book: BookId,
  page: number,
  answerOf?: number,
  heading?: string,
  printed?: number,
) {
  const lang = useApp.getState().lang;
  useReading.setState({
    book,
    page: editionPage(book, page, lang, printed),
    answerOf: answerOf && editionPage(book, answerOf, lang),
    heading,
  });
  if (useApp.getState().panel !== "library") panel("library");
}
function sync() {
  useApp.setState({ ...route(), panel: initialPanel(), surfaceExample: -1 });
  window.scrollTo({ top: 0, behavior: "instant" });
}
window.addEventListener("popstate", sync);
export function go(path: string) {
  if (path !== location.pathname) history.pushState(null, "", path);
  sync();
}
export function openMap() {
  const { topic, url, path, school, state } = useApp.getState();
  if (state === "KNOWLEDGE_MAP") return;
  history.pushState(
    { from: path },
    "",
    (school ? "/school/map" : "/map") +
      (topic ? "?topic=" + url.split("/")[school ? 3 : 2] : ""),
  );
  sync();
}
export function leaveMap() {
  if (history.state?.from) history.back();
  else go(useApp.getState().school ? "/school" : "/");
}
