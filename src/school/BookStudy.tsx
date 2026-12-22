import { BookOpen, Box } from "lucide-react";
import { useText, openSurface } from "../app/model";
import { LiquidKey } from "../app/LiquidKey";
import { Formula } from "../lesson/Formula";
import { reading, numberOf } from "./readings";
import { bookDimensions } from "./deeper";
import { SchoolOriginal } from "../sources/Original";
import type { Unit } from "./course";
import "./study.css";

export function BookExample({ unit }: { unit: Unit }) {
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
      <SchoolOriginal pages={[page]} />
    </div>
  );
}
