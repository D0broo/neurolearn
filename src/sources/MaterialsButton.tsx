import { LibraryBig } from "lucide-react";
import { read, useApp, useText } from "../app/model";
import { LiquidKey } from "../app/LiquidKey";
import { chapterInfo } from "../school/books";
import { books, courseBooks } from "./books";
import "./links.css";
export function MaterialsButton({ menu = false }: { menu?: boolean }) {
  const { school, url, topic, lesson, section } = useApp(),
    t = useText();
  const scan = school
    ? chapterInfo(
        (lesson ?? topic?.lessons[0])?.school?.chapter ??
          (section?.path.endsWith("geometry") ? 29 : 1),
      )
    : undefined;
  const id = scan
    ? scan.book
    : topic
      ? courseBooks(url).lecture
      : section?.path === "/functional"
        ? "functional"
        : section?.path === "/algebra"
          ? "algebra"
          : "analysis";
  const page =
    scan?.page ??
    lesson?.refs.lecture ??
    topic?.lessons[0].refs.lecture ??
    books[id].chapters[1].page;
  const label = t("Материалы|Матеріали");
  return (
    <LiquidKey
      className={menu ? "shortcut materialKey" : "materialKey"}
      aria-label={label}
      title={label}
      aria-haspopup="dialog"
      onClick={() => read(id, page)}
    >
      <LibraryBig />
      <span>{label}</span>
    </LiquidKey>
  );
}
