import type { Language } from "../i18n/language";
import index from "../../content/books.json" with { type: "json" };
import {
  schoolBooks,
  schoolVolume,
  schoolOffsets,
  type SchoolBook,
} from "../school/books";
export type BookId = keyof typeof index | SchoolBook;
// The lesson catalogue uses the Ukrainian edition's page numbers.
// Each row lists the corresponding PDF sheet, starting at sheet 1.
const analysisPages = {
  ru: [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 13, 15, 16, 17, 17, 19, 20, 21, 22,
    23, 24, 26, 27, 28, 29, 30, 30, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41,
  ],
  de: [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 13, 15, 16, 17, 17, 18, 20, 21, 21,
    22, 24, 26, 27, 28, 29, 30, 30, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41,
  ],
  en: [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 12, 14, 15, 16, 16, 18, 19, 20, 21,
    22, 23, 25, 26, 27, 28, 29, 29, 31, 32, 32, 34, 35, 36, 37, 38, 39, 40,
  ],
};
export function editionPage(
  id: BookId,
  page: number,
  lang: Language,
  printed?: number,
) {
  if (lang === "uk") return page;
  if (id === "analysis") return analysisPages[lang][page - 1] ?? page;
  // The translations have a single printed page per sheet, including odd pages.
  if (id === "problems")
    return (
      printed ??
      index.problems.chapters.find((ch) => ch.page === page)?.printed ??
      Math.max(1, 2 * page - 2)
    );
  return page;
}
export function volume(id: BookId, page: number, lang: Language = "uk") {
  if (lang === "uk")
    return id in schoolBooks
      ? schoolVolume(id as SchoolBook, page)
      : { url: "/sources/" + id + ".pdf", index: page };
  const base = "/sources/" + lang + "/" + id;
  // Keep each part of the scanned answer key under the static asset limit.
  if (id === "schoolAnswers")
    return {
      url: base + "-" + Math.floor((page - 1) / 6) + ".pdf",
      index: ((page - 1) % 6) + 1,
    };
  return { url: base + ".pdf", index: page };
}
export type Chapter = {
  page: number;
  title: string;
  exercises?: string;
  firstOnPage?: number[];
  hints?: number;
  printed?: number;
  solutions?: number;
  tasks?: number;
  answers?: number;
};
export const books: Record<
  BookId,
  { title: string; pages: number; chapters: Chapter[] }
> = { ...index, ...schoolBooks };
export const bookIds = Object.keys(index) as BookId[];
export function edition(id: BookId, lang: Language) {
  const book = books[id];
  if (lang === "uk" || (id !== "analysis" && id !== "problems")) return book;
  return {
    ...book,
    pages: id === "problems" ? 480 : analysisPages[lang].at(-1)!,
    chapters: book.chapters.map((ch) => ({
      ...ch,
      page: editionPage(id, ch.page, lang, ch.printed),
    })),
  };
}
export function chapterAt(
  book: BookId,
  page: number,
  chapters = books[book].chapters,
) {
  let found = chapters[0];
  for (const ch of chapters) {
    if (ch.page > page) break;
    found = ch;
  }
  return found;
}
export function courseBooks(url: string) {
  if (url.startsWith("/functional/"))
    return { lecture: "functional", workbook: "functional" } as const;
  const lecture: BookId = url.startsWith("/analysis/") ? "analysis" : "algebra";
  const workbook: BookId = lecture === "analysis" ? "calculus" : "geometry";
  return { lecture, workbook };
}
// In the scanned book, spread 1 is the cover. Spread 2 contains printed pages 2 and 3.
export const spread = (printed: number) => Math.floor(printed / 2) + 1;
export const pageLabel = (id: BookId, n: number) =>
  id in schoolBooks
    ? String(n + schoolOffsets[id as SchoolBook])
    : id === "problems" && n > 1
      ? n * 2 - 2 + (n === 241 ? "" : "–" + (n * 2 - 1))
      : String(n);

// The workbook uses continuous exercise numbers. Pages are one-based.
export function functionalExercise(query: string) {
  const matched = query
    .trim()
    .match(/^(?:(?:фа|fa)\s*)?(?:№|#|вправа|упражнение|задача)\s*(\d{1,3})$/iu);
  if (!matched) return;
  const number = Number(matched[1]);
  for (const ch of books.functional.chapters) {
    if (!ch.exercises || !ch.firstOnPage) continue;
    const [start, end] = ch.exercises.split("–").map(Number);
    if (number < start || number > end) continue;
    const offset = ch.firstOnPage.filter((n) => n <= number).length - 1;
    return { number, page: ch.page + offset };
  }
}
