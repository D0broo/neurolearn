import { lazy, Suspense, useState } from "react";
import { BookOpen, ArrowUpRight, Box } from "lucide-react";
import { read, useText, openSurface, useApp } from "../app/model";
import { LiquidKey } from "../app/LiquidKey";
import { Formula } from "../lesson/Formula";
import { reading, numberOf } from "./readings";
import { bookDimensions } from "./deeper";
import { schoolOffsets } from "./books";
import type { Unit } from "./course";
import "../sources/library.css";
import "./study.css";

const Page = lazy(() => import("../sources/Page"));
type Props = { unit: Unit; active: boolean };
function Original({
  pages,
  active,
  theory = false,
}: {
  pages: number[];
  active: boolean;
  theory?: boolean;
}) {
  const [index, select] = useState(0);
  const printed = pages[index] ?? pages[0],
    book = printed >= 362 ? "schoolGeometry" : "schoolAlgebra",
    page = printed - schoolOffsets[book],
    t = useText();
  return (
    <div className="bookPane">
      <small>
        <BookOpen size={16} />
        {t(theory ? "Теория из учебника" : "Оригинал")} · UA
      </small>
      <div className="bookToolbar">
        <div className="qualityOptions">
          {pages.length === 1 ? (
            <small>PDF · {printed}</small>
          ) : (
            pages.map((n, i) => (
              <LiquidKey
                key={n}
                aria-pressed={printed === n}
                onClick={() => select(i)}
              >
                PDF · {n}
              </LiquidKey>
            ))
          )}
        </div>
        <LiquidKey className="bookJump" onClick={() => read(book, page)}>
          {t("Открыть в книге")}
          <ArrowUpRight size={16} />
        </LiquidKey>
      </div>
      {active && (
        <Suspense fallback={<span>PDF…</span>}>
          <Page key={printed} book={book} page={page} zoom={1} />
        </Suspense>
      )}
    </div>
  );
}
export function TheoryPages({ unit, active }: Props) {
  const t = useText(),
    description = useApp((s) => s.notes[unit.title]);
  return (
    <div className="bookStudy">
      <small>{t("Как применять")}</small>
      <p>{description}</p>
      <Formula value={reading(unit).extension} />
      <Original pages={reading(unit).theory} active={active} theory />
    </div>
  );
}
export function BookExample({ unit, active }: Props) {
  const t = useText(),
    { page, math, ref } = reading(unit);
  return (
    <div className="bookStudy textbookExample">
      <small>
        <BookOpen size={17} />
        {t(
          ref.includes(".") ? "Задача из учебника" : "Пример по разделу",
        )} · {page}
        {ref && " / № " + ref}
      </small>
      <Formula value={math[0]} />
      <ol>
        {math.slice(1, -1).map((value, i) => (
          <li key={i}>
            <Formula value={value} />
          </li>
        ))}
      </ol>
      <div className="result">
        <small>{t("Ответ|Відповідь")}</small>
        <Formula value={math.at(-1)!} />
      </div>
      {bookDimensions[numberOf(unit)] && (
        <LiquidKey
          className="showSurface"
          aria-haspopup="dialog"
          onClick={() => openSurface(-2)}
        >
          <Box />
          {t("Показать в 3D")}
        </LiquidKey>
      )}
      <Original pages={[page]} active={active} />
    </div>
  );
}
