import { memo, useId, useMemo, useState } from "react";
import katex from "katex";
import { Check, Lightbulb, RotateCcw, CircleAlert } from "lucide-react";
import { useText } from "../app/model";
import { LiquidKey } from "../app/LiquidKey";
import type { Unit } from "./course";
import { checkAnswer, question } from "./answers";
import "./practice.css";

// The markup here comes exclusively from the course, never from the input.
const MathLabel = memo(function MathLabel({ tex }: { tex: string }) {
  return (
    <span
      className="checkMath"
      dangerouslySetInnerHTML={{ __html: katex.renderToString(tex) }}
    />
  );
});
export function PracticeMeter({
  done,
  total,
}: {
  done: number[];
  total: number;
}) {
  const t = useText();
  return (
    <div className="practiceMeter" aria-live="polite">
      <span>
        {t(done.length === total ? "Все задания решены" : "Решено")}{" "}
        {done.length} / {total}
      </span>
      <div className="segments" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <i key={i} data-on={done.includes(i)} />
        ))}
      </div>
    </div>
  );
}
export function PracticeCheck({
  unit,
  index,
  onSolved,
}: {
  unit: Unit;
  index: number;
  onSolved: () => void;
}) {
  const t = useText();
  const test = useMemo(() => question(unit, index), [unit, index]);
  const [entry, write] = useState("");
  const [status, setStatus] = useState<ReturnType<typeof checkAnswer> | null>(
    null,
  );
  const [tip, showTip] = useState(false);
  const id = useId(),
    complete = status === "correct";
  const update = (s: string) => {
    write(s);
    setStatus(null);
  };
  const feedback = complete
    ? "Верно!"
    : status === "invalid"
      ? "Введи число или дробь, например 0,5 или 1/2. Знаменатель не может быть нулём."
      : "Попробуй ещё раз";
  return (
    <form
      className="practiceCheck"
      data-state={status ?? "ready"}
      onSubmit={(e) => {
        e.preventDefault();
        if (complete || !entry.trim()) return;
        const result = checkAnswer(test, entry);
        setStatus(result);
        if (result === "correct") {
          showTip(false);
          onSolved();
        }
        if (result === "retry") showTip(true);
      }}
    >
      {test.type === "number" ? (
        <label className="answerField">
          <span>{t("Твой ответ")}</span>
          <input
            value={entry}
            onChange={(e) => update(e.target.value)}
            aria-label={t("Твой ответ") + " " + (index + 1)}
            autoComplete="off"
            maxLength={64}
            readOnly={complete}
            aria-invalid={status === "invalid" || status === "retry"}
            aria-describedby={id}
            placeholder={t("Число или дробь")}
          />
          {test.degree && <b aria-hidden="true">°</b>}
        </label>
      ) : (
        <fieldset
          className="answerOptions"
          disabled={complete}
          aria-describedby={id}
        >
          <legend>{t("Выбери ответ")}</legend>
          {test.choices.map((option, i) => (
            <label key={option} data-selected={entry === option}>
              <input
                type="radio"
                name={"answer-" + id}
                value={option}
                checked={entry === option}
                onChange={() => update(option)}
                aria-label={String.fromCharCode(65 + i) + " " + option}
              />
              <span aria-hidden="true">{String.fromCharCode(65 + i)}</span>
              <MathLabel tex={option} />
            </label>
          ))}
        </fieldset>
      )}
      <div className="checkBar">
        {!complete && (
          <LiquidKey type="submit" className="primary" disabled={!entry.trim()}>
            <Check size={16} />
            {t("Проверить")}
          </LiquidKey>
        )}
        {!complete && (
          <button
            type="button"
            className="checkHint"
            aria-expanded={tip}
            aria-controls={id + "-hint"}
            onClick={() => showTip(!tip)}
          >
            <Lightbulb size={16} />
            {t(tip ? "Скрыть подсказку" : "Подсказка|Підказка")}
          </button>
        )}
        <span id={id} role="status">
          {status && (
            <>
              {complete ? (
                <Check />
              ) : status === "retry" ? (
                <RotateCcw />
              ) : (
                <CircleAlert />
              )}
              {t(feedback)}
            </>
          )}
        </span>
      </div>
      <div id={id + "-hint"} className="answerHint" hidden={!tip}>
        {tip && (
          <>
            <MathLabel tex={unit.identity} />
            <p>{t(unit.note)}</p>
          </>
        )}
      </div>
    </form>
  );
}
