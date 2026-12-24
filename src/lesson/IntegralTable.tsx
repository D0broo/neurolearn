import type { Language } from "../i18n/language";
import type { Entry } from "../encyclopedia/catalog";
import { records } from "../encyclopedia/records";

import { Formula } from "./Formula";
import { firstOf, useGradual } from "../app/gradual";

const labels = {
  uk: [
    "Таблиця невизначених інтегралів",
    "Інтеграл",
    "Первісна",
    "Степені й показникові функції",
    "Тригонометричні функції",
    "Дроби й корені",
    "Гіперболічні функції",
    "Приклади",
  ],
  ru: [
    "Таблица неопределённых интегралов",
    "Интеграл",
    "Первообразная",
    "Степени и показательные функции",
    "Тригонометрические функции",
    "Дроби и корни",
    "Гиперболические функции",
    "Примеры",
  ],
  en: [
    "Table of indefinite integrals",
    "Integral",
    "Antiderivative",
    "Powers and exponentials",
    "Trigonometric functions",
    "Fractions and radicals",
    "Hyperbolic functions",
    "Examples",
  ],
  de: [
    "Tabelle unbestimmter Integrale",
    "Integral",
    "Stammfunktion",
    "Potenzen und Exponentialfunktionen",
    "Trigonometrische Funktionen",
    "Brüche und Wurzeln",
    "Hyperbelfunktionen",
    "Beispiele",
  ],
};
const basic = records.filter(
  (r) => r.kind === "integral" && r.lesson === "primitive",
);
const trig = records.filter(
  (r) => r.kind === "integral" && r.lesson === "trig",
);
const elementary = new Set([
  "powerInt",
  "lnInt",
  "exponential",
  "expInt",
  "rootInt",
]);
export const tabulatedIntegrals = new Set(
  [...basic, ...trig].map((r) => r.math),
);
export function isHyperbolicIntegral(math: string) {
  return (
    math.startsWith("\\int") &&
    /\\(?:sinh|cosh|tanh|coth)\b/.test(math.split("=")[0])
  );
}
const sections = [
  [
    { math: "\\int 1\\,dx=x+C", condition: undefined },
    ...basic.filter((r) => elementary.has(r.model ?? "")),
  ],
  trig,
  basic.filter((r) => !elementary.has(r.model ?? "")),
];
export function IntegralTable({
  lang,
  hyperbolic,
}: {
  lang: Language;
  hyperbolic: Entry[];
}) {
  const text = labels[lang];
  const extra = hyperbolic.map((e) => {
    const [math, condition] = e.math.split(",\\quad ");
    return { math, condition: e.condition ?? condition };
  });
  const lists = [...sections, extra];
  const shown = useGradual(lists.flat().length, 2);
  return (
    <div className="lessonReference integralReference">
      <table>
        <caption>{text[0]}</caption>
        <thead>
          <tr>
            <th scope="col">{text[1]}</th>
            <th scope="col">{text[2]}</th>
          </tr>
        </thead>
        {firstOf<(typeof lists)[number][number]>(lists, shown).map(
          (rows, i) => (
            <tbody key={i}>
              <tr>
                <th colSpan={2} scope="rowgroup">
                  {text[i + 3]}
                </th>
              </tr>
              {rows.map(({ math, condition }) => {
                const [left, right] = math.split("=");
                return (
                  <tr key={math}>
                    <td>
                      <Formula value={left} />
                    </td>
                    <td>
                      <Formula value={right} />
                      {condition && (
                        <div className="integralCondition">
                          <Formula value={condition} />
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          ),
        )}
      </table>
      <details>
        <summary>{text[7]}</summary>
        {basic.map(
          (r) => r.example && <Formula key={r.id} value={r.example} />,
        )}
      </details>
    </div>
  );
}
