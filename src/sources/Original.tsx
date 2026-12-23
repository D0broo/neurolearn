import { useState } from "react";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { LiquidKey } from "../app/LiquidKey";
import { read, useApp, useText } from "../app/model";
import type { Language } from "../i18n/language";
import { schoolOffsets } from "../school/books";
import "./original.css";

export const originalActions = {
  ru: "Открыть оригинал",
  uk: "Відкрити оригінал",
  en: "Open original",
  de: "Original öffnen",
} satisfies Record<Language, string>;

export function SchoolOriginal({ pages }: { pages: number[] }) {
  const lang = useApp((s) => s.lang),
    t = useText();
  const [choice, choose] = useState(0);
  const selected = pages[choice] ?? pages[0];
  const book = selected >= 362 ? "schoolGeometry" : "schoolAlgebra";
  const label = (printed: number) => t("с. |с. ") + printed;
  return (
    <div className="sourcePicker">
      <LiquidKey
        className="bookJump"
        aria-haspopup="dialog"
        title={label(selected)}
        onClick={() => read(book, selected - schoolOffsets[book])}
      >
        <BookOpen />
        {originalActions[lang]}
        <ArrowUpRight />
      </LiquidKey>
      {pages.length > 1 ? (
        <select
          aria-label={originalActions[lang] + " · PDF"}
          value={pages.indexOf(selected)}
          onChange={(ev) => choose(+ev.target.value)}
        >
          {pages.map((p, i) => (
            <option key={i} value={i}>
              {label(p)}
            </option>
          ))}
        </select>
      ) : (
        <span>{label(selected)}</span>
      )}
      <span>PDF · {lang === "uk" ? "UA" : lang.toUpperCase()}</span>
    </div>
  );
}
