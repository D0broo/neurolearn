import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  Box,
  ChartSpline,
  Check,
  ChevronDown,
  GraduationCap,
  Grid3X3,
  Layers,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  RotateCcw,
  Play,
  Pause,
  X,
  Ruler,
  Axis3D,
  Bookmark,
  FolderOpen,
  ArrowUpRight,
  FlaskConical,
} from "lucide-react";
import katex from "katex";
import { LiquidKey } from "../app/LiquidKey";
import { go, panel, useApp, useText } from "../app/model";
import { viewReady } from "../app/ready";
import { useQuietMotion } from "../app/preferences";
import { makePlot } from "../lesson/surfaces/plot";
import { fmt } from "../laboratory/expression";
import { fields, branchesList } from "./catalog";
import { schoolTopics, variants, type Unit } from "./course";
import { Drawing } from "./Diagram";
import { buildScene, volumetric, type Layers as LayerConfig } from "./mesh";
import {
  type Control,
  toolFor,
  expressionFor,
  numberOf,
  investigate,
} from "./tools";
import { bookDimensions } from "./deeper";
import "./lab.css";
function MathText({ value }: { value: string }) {
  return (
    <div
      className="expr"
      dangerouslySetInnerHTML={{
        __html: katex.renderToString(value, {
          displayMode: true,
          throwOnError: false,
          trust: false,
        }),
      }}
    />
  );
}
const entries = branchesList.flatMap((branch) =>
  branch.entries.flatMap(([url, topic]) =>
    schoolTopics[url].lessons.map((l) => ({
      path: url + "/" + l.id,
      unit: l.school!,
      topic,
      branch,
    })),
  ),
);
const initial = entries.find((e) => numberOf(e.unit) === 132)!;
function Picker({
  name,
  items,
  choose,
}: {
  name: string;
  items: [string, string][];
  choose: (v: string) => void;
}) {
  const ref = useRef<HTMLDetailsElement>(null),
    t = useText();
  return (
    <details
      className="sciencePick"
      ref={ref}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget))
          e.currentTarget.open = false;
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          e.currentTarget.open = false;
        }
      }}
    >
      <summary>
        {t(name)} <ChevronDown size={16} />
      </summary>
      <div>
        {items.map(([value, label]) => (
          <button
            type="button"
            key={value}
            aria-current={name === label}
            onClick={() => {
              choose(value);
              ref.current!.open = false;
            }}
          >
            {t(label)}
            {name === label && <Check size={15} />}
          </button>
        ))}
      </div>
    </details>
  );
}
function Range({
  control: c,
  value,
  onInput,
}: {
  control: Control;
  value: number;
  onInput: (n: number) => void;
}) {
  const [draft, show] = useState<string | null>(null);
  const parse = (s: string) => {
    const n = Number(s.replace(",", "."));
    return s.trim() &&
      Number.isFinite(n) &&
      n >= c.min &&
      n <= c.max &&
      (c.step !== 1 || Number.isInteger(n))
      ? n
      : null;
  };
  const max = Math.min(
    c.max,
    Math.max(
      Math.abs(c.min),
      Math.ceil(c.value * 2),
      value,
      c.max <= 1 ? 1 : 12,
    ),
  );
  const error = draft != null && parse(draft) == null;
  return (
    <label className="schoolRange">
      <b>{c.key}</b>
      <input
        type="range"
        aria-label={c.key}
        min={c.min}
        max={max}
        style={
          {
            "--progress": (100 * (value - c.min)) / (max - c.min) + "%",
          } as React.CSSProperties
        }
        step={c.step === 1 ? 1 : "any"}
        value={value}
        onChange={(e) => {
          show(null);
          onInput(Math.round(Number(e.target.value) * 100) / 100);
        }}
      />
      <input
        type="text"
        inputMode="decimal"
        aria-label={c.key + " ="}
        maxLength={15}
        aria-invalid={error}
        value={draft ?? fmt(value, 5)}
        onChange={(e) => {
          const s = e.currentTarget.value;
          show(s);
          const n = parse(s);
          if (n !== null) onInput(n);
        }}
        onBlur={() => show(null)}
        onKeyDown={(e) => {
          if (e.key === "Enter") e.currentTarget.blur();
        }}
      />
    </label>
  );
}
function Curve({ data }: { data: ReturnType<typeof investigate> }) {
  const [x, y] = data.marker;
  const step = data.scale;
  return (
    <svg
      viewBox="0 0 560 340"
      role="img"
      className="schoolFigure customPlot"
      aria-label={data.problem}
    >
      <path d="M0 170H560M280 0V340" className="axes" />
      {Array.from({ length: 17 }, (_, i) => (
        <path
          key={i}
          d={
            "M" +
            (280 + (i - 8) * step) +
            " 166v8 M276 " +
            (170 + (i - 8) * step) +
            "h8"
          }
        />
      ))}
      <text x={537} y={158}>
        x
      </text>
      <text x={296} y={22}>
        y
      </text>
      {data.paths.map((d, i) => (
        <path key={i} d={d} className={i ? "contrast" : "heavy"} />
      ))}
      {Number.isFinite(y) && Math.abs(y) < 400 && (
        <>
          <path d={"M" + x + " 170V" + y + "H280"} className="guide" />
          <circle cx={x} cy={y} r={6} className="dot" />
        </>
      )}
      {data.roots.map(([u, v], i) => (
        <circle key={i} cx={u} cy={v} r={6} className="extraTile" />
      ))}
    </svg>
  );
}
const storeKey = "neurolearn.school.models.v2";
type Saved = {
  section?: boolean;
  path: string;
  n: number;
  values: number[];
  raw: string;
  cut: number;
  x: number;
  mode: string;
};
function saved(): Saved[] {
  try {
    const rows = JSON.parse(localStorage.getItem(storeKey) ?? "[]");
    return Array.isArray(rows)
      ? rows
          .filter(
            (s) =>
              s &&
              entries.some((e) => e.path === s.path) &&
              Array.isArray(s.values) &&
              s.values.every(Number.isFinite) &&
              typeof s.raw === "string" &&
              variants.includes(s.n),
          )
          .slice(0, 12)
      : [];
  } catch {
    return [];
  }
}
export default function SchoolLab({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const app = useApp(),
    t = useText();
  const [start, set] = useState(() => {
    const { path, unit } = entries.find((e) => e.path === app.path) ?? initial;
    const dimensions =
      app.surfaceExample === -2 && bookDimensions[numberOf(unit)];
    const n = variants[app.surfaceExample] ?? 4;
    const model: Saved | undefined = dimensions
      ? { path, n, values: dimensions, cut: 0.5, x: 2, mode: "3d", raw: "" }
      : undefined;
    return { path, n, seed: 0, model };
  });
  const [shelf, update] = useState(saved),
    [open, toggle] = useState(false),
    [stored, signal] = useState(false);
  const current = entries.find((e) => e.path === start.path)!,
    { unit, branch } = current;
  const field = fields.find((f) => f.units.includes(branch))!;
  const choose = (path: string, n = 4, model?: Saved) => {
    set({ path, n, model, seed: start.seed + 1 });
    toggle(false);
    signal(false);
  };
  useEffect(() => {
    if (standalone) viewReady();
  }, [standalone]);
  const save = (item: Saved) => {
    const next = [
      item,
      ...shelf.filter((e) => JSON.stringify(e) !== JSON.stringify(item)),
    ].slice(0, 12);
    try {
      localStorage.setItem(storeKey, JSON.stringify(next));
      update(next);
      signal(true);
      setTimeout(() => signal(false), 2200);
    } catch {
      toggle(true);
    }
  };
  return (
    <section
      className={"schoolLab " + (standalone ? "independentLab" : "lessonLab")}
    >
      <div className="scienceHead">
        <div>
          <small>
            <FlaskConical size={16} />
            {t("Школьная лаборатория")}
          </small>
          <h2 id="drawerTitle">{t(unit.title)}</h2>
        </div>
        <div className="scienceBook">
          <LiquidKey
            title={t("Мои модели")}
            aria-label={t("Мои модели")}
            aria-pressed={open}
            onClick={() => toggle(!open)}
          >
            <FolderOpen size={18} />
            {shelf.length || null}
          </LiquidKey>
          <LiquidKey
            className="dismiss"
            aria-label={t("Закрыть|Закрити")}
            onClick={() => (standalone ? go("/school") : panel(null))}
          >
            <X />
          </LiquidKey>
        </div>
      </div>
      {open && (
        <div className="schoolShelf">
          <small>
            {t("Мои модели")} · {shelf.length}
          </small>
          {shelf.map((s, i) => (
            <LiquidKey key={i} onClick={() => choose(s.path, s.n, s)}>
              {t(entries.find((e) => e.path === s.path)!.unit.title)} ·{" "}
              {s.mode === "graph"
                ? s.raw
                : s.values.length
                  ? s.values.map((n) => fmt(n, 2)).join(" × ")
                  : s.n - 1}
            </LiquidKey>
          ))}
        </div>
      )}
      <div className="experimentPick">
        <div className="qualityOptions">
          {fields.map((f) => (
            <LiquidKey
              key={f.path}
              aria-pressed={f === field}
              onClick={() => {
                if (f !== field)
                  choose(
                    f === fields[1]
                      ? initial.path
                      : entries.find((e) => numberOf(e.unit) === 46)!.path,
                  );
              }}
            >
              {t(f.title)}
            </LiquidKey>
          ))}
        </div>
        <Picker
          name={branch.title}
          items={field.units.map((b) => [b.path, b.title])}
          choose={(v) => choose(entries.find((e) => e.branch.path === v)!.path)}
        />
        <Picker
          name={unit.title}
          items={entries
            .filter((e) => e.branch === branch)
            .map((e) => [e.path, e.unit.title])}
          choose={(v) => choose(v)}
        />
        <LiquidKey
          className="primary goStudy"
          onClick={() =>
            current.path === app.path ? panel(null) : go(current.path)
          }
        >
          <GraduationCap size={17} />
          {t("К уроку")}
          <ArrowUpRight size={16} />
        </LiquidKey>
      </div>
      <Experiment
        key={start.seed}
        unit={unit}
        path={current.path}
        n={start.n}
        choose={choose}
        model={start.model}
        save={save}
        stored={stored}
      />
    </section>
  );
}
function Experiment({
  unit,
  n,
  path,
  choose,
  model,
  save,
  stored,
}: {
  unit: Unit;
  n: number;
  path: string;
  choose: (path: string, n: number) => void;
  model?: Saved;
  save: (item: Saved) => void;
  stored: boolean;
}) {
  const t = useText(),
    quiet = useQuietMotion();
  const id = numberOf(unit),
    base = useMemo(() => unit.variant(n), [unit, n]),
    tool = useMemo(() => toolFor(id, base.diagram), [base, id]);
  const solid = volumetric.has(base.diagram.kind),
    ball = base.diagram.kind === "sphere" || id === 139;
  const [mode, switchMode] = useState(model?.mode ?? (tool ? "3d" : "lesson"));
  const [values, change] = useState(
    model?.values ?? tool?.controls.map((c) => c.value) ?? [],
  );
  const [ratio, slice] = useState(
      model?.cut ?? (id === 139 ? 0.6 : ball ? 0.28 : 0.48),
    ),
    [x, point] = useState(model?.x ?? 2);
  const [raw, type] = useState(model?.raw ?? expressionFor(id, base.diagram)),
    [scale, zoom] = useState(1);
  const [layers, setLayer] = useState<LayerConfig>({
    grid: true,
    axes: true,
    wire: true,
    measure: true,
    cut: model?.section ?? (id === 139 || id === 113),
  });
  const [full, expand] = useState(false),
    [spin, run] = useState(false);
  const plot = useRef<ReturnType<typeof makePlot> | null>(null),
    canvas = useRef<HTMLCanvasElement>(null);
  const is3 = mode === "3d",
    graph = mode === "graph";
  const fromBook =
    model?.values === bookDimensions[id] && !!model && values === model.values;
  const updated =
    tool &&
    (fromBook ||
      values.some((x, i) => x !== tool.controls[i]?.value) ||
      (id === 139 && ratio !== 0.6));
  const computed = useMemo(() => {
    try {
      return tool ? tool.compute(values) : null;
    } catch {
      return null;
    }
  }, [values, tool]);
  const data = computed?.diagram ?? base.diagram;
  const geometry = useMemo(
    () => (is3 ? buildScene(data, ratio, layers, id) : null),
    [data, is3, ratio, layers, id],
  );
  const plotData = useMemo(() => {
    if (graph)
      try {
        return investigate(raw, x, 7 / scale);
      } catch {
        return null;
      }
  }, [graph, raw, x, scale]);
  const invalid = graph ? !plotData : tool && !computed;
  const cut = solid && layers.cut;
  const result = graph ? plotData : updated ? computed : base;
  useLayoutEffect(() => {
    if (!canvas.current || !geometry) return;
    const controller = makePlot(canvas.current, geometry.scene, cut);
    plot.current = controller;
    if (!solid && id !== 118 && id !== 114 && id !== 115 && id !== 116)
      controller.reset(true);
    return () => {
      controller.dispose();
      plot.current = null;
    };
  }, [is3, solid, id]);
  useLayoutEffect(() => {
    if (geometry) plot.current?.update(geometry.scene, cut);
  }, [geometry, cut]);
  useEffect(() => {
    plot.current?.motion(!quiet);
    plot.current?.rotate(!quiet && spin);
    if (quiet) run(false);
  }, [spin, quiet, is3]);
  useEffect(() => {
    if (!full) return;
    const handle = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        expand(false);
      }
    };
    window.addEventListener("keydown", handle, true);
    return () => window.removeEventListener("keydown", handle, true);
  }, [full]);
  const resetView = () => {
    plot.current?.reset();
    run(false);
    zoom(1);
  };
  const magnify = (k: number) => {
    plot.current?.magnify(k);
    if (!is3) zoom((v) => Math.max(0.5, Math.min(3, v * k)));
  };
  const buttons = [
    { name: "Увеличить", Icon: Plus, act: () => magnify(1.2) },
    { name: "Уменьшить", Icon: Minus, act: () => magnify(1 / 1.2) },
    { name: "Исходный вид", Icon: RotateCcw, act: resetView },
    {
      name: full ? "Свернуть" : "Полный экран",
      Icon: full ? Minimize2 : Maximize2,
      act: () => expand(!full),
    },
  ];
  const switches: [keyof LayerConfig, string, typeof Ruler][] = [
    ["cut", "Плоскость сечения", Layers],
    ["grid", "Сетка", Grid3X3],
    ["axes", "Оси", Axis3D],
    ["wire", "Сетка поверхности", Box],
    ["measure", "Размеры", Ruler],
  ];
  return (
    <div className="experimentBody">
      <div className="experimentCanvas" data-full={full}>
        <div className="experimentPanel" data-rotate={is3}>
          <div className="modelTop">
            <small>
              {is3 ? "XYZ" : graph ? "f(x)" : "XY"}　/　
              {fromBook
                ? t("Из учебника")
                : updated || graph
                  ? t("Своя модель")
                  : t("Вариант") + " " + (n - 1)}
            </small>
            <div className="modelKeys">
              {is3 && (
                <LiquidKey
                  onClick={() => plot.current?.reset(true)}
                  title={t("Вид сверху")}
                  aria-label={t("Вид сверху")}
                >
                  XY
                </LiquidKey>
              )}
              {is3 && !quiet && (
                <LiquidKey
                  title={t("Вращать")}
                  aria-label={t("Вращать")}
                  aria-pressed={spin}
                  onClick={() => run(!spin)}
                >
                  {spin ? <Pause /> : <Play />}
                </LiquidKey>
              )}
              {buttons.map(({ name, Icon, act }) => (
                <LiquidKey
                  title={t(name)}
                  aria-label={t(name)}
                  key={name}
                  onClick={act}
                >
                  <Icon />
                </LiquidKey>
              ))}
            </div>
          </div>
          <div className="sceneFrame">
            {is3 ? (
              <canvas
                className="schoolFigure"
                tabIndex={0}
                aria-label={t(unit.title)}
                ref={canvas}
              />
            ) : graph ? (
              plotData && <Curve data={plotData} />
            ) : (
              <div
                className="drawingFrame"
                style={{ transform: "scale(" + scale + ")" }}
              >
                <Drawing data={data} title={t(unit.title)} rotation={30} />
              </div>
            )}
          </div>
          {is3 && (
            <div className="cutReading">
              {cut && geometry ? (
                <>
                  {t("Площадь сечения")} ≈ {fmt(geometry.area, 3)}　·　z ={" "}
                  {fmt(geometry.scene.h, 2)}
                </>
              ) : (
                t("Тяните для вращения|Тягніть для обертання")
              )}
            </div>
          )}
        </div>
        <div className="plotFoot">
          <LiquidKey
            className="storeModel"
            disabled={!!invalid}
            onClick={() =>
              save({ path, n, values, raw, cut: ratio, x, mode, section: cut })
            }
          >
            {stored ? <Check /> : <Bookmark />}
            {t(stored ? "Сохранено на устройстве" : "Сохранить|Зберегти")}
          </LiquidKey>
          <LiquidKey onClick={() => choose(path, n)}>
            <RotateCcw />
            {t("Сбросить|Скинути")}
          </LiquidKey>
        </div>
      </div>
      <div className="experimentNotes">
        <div className="qualityOptions labModes">
          {tool ? (
            <>
              <LiquidKey
                aria-pressed={is3 && !cut}
                onClick={() => {
                  switchMode("3d");
                  if (solid) setLayer({ ...layers, cut: false });
                  zoom(1);
                }}
              >
                <Box />
                3D
              </LiquidKey>
              {solid && (
                <LiquidKey
                  aria-pressed={cut}
                  onClick={() => setLayer({ ...layers, cut: true })}
                >
                  <Layers />
                  {t("Сечение")}
                </LiquidKey>
              )}
              {!solid && id !== 118 && (
                <LiquidKey
                  aria-pressed={!is3}
                  onClick={() => {
                    run(false);
                    switchMode("lesson");
                    zoom(1);
                  }}
                >
                  <ChartSpline />
                  2D
                </LiquidKey>
              )}
            </>
          ) : (
            <>
              <LiquidKey
                aria-pressed={!graph}
                onClick={() => switchMode("lesson")}
              >
                {t("Модель урока")}
              </LiquidKey>
              <LiquidKey
                aria-pressed={graph}
                onClick={() => switchMode("graph")}
              >
                {t("Свой график")}
              </LiquidKey>
            </>
          )}
        </div>
        <div className="scienceInputs">
          {graph ? (
            <>
              <label className="customExpression">
                {t("Формула или уравнение")}
                <input
                  value={raw}
                  aria-invalid={!!invalid}
                  spellCheck={false}
                  maxLength={150}
                  onChange={(e) => type(e.target.value)}
                  placeholder="2x + 3 = 7"
                />
              </label>
              <div className="formulaKeys qualityOptions">
                {["x^2", "sin(x)", "2x+3=7", "1/2+1/3"].map((s) => (
                  <LiquidKey key={s} onClick={() => type(s)}>
                    {s}
                  </LiquidKey>
                ))}
              </div>
              <Range
                control={{ key: "x", value: 2, min: -20, max: 20, step: 0.1 }}
                value={x}
                onInput={point}
              />
            </>
          ) : tool ? (
            <>
              <small>
                <Ruler size={16} />
                {t("Свои данные")}
              </small>
              {tool.controls.map((control, i) => (
                <Range
                  key={control.key}
                  control={control}
                  value={values[i]}
                  onInput={(v) =>
                    change(values.map((a, j) => (i === j ? v : a)))
                  }
                />
              ))}
              {cut && (
                <Range
                  control={{
                    key: "z / " + (ball ? "r" : "h"),
                    min: ball ? -1 : 0,
                    max: 1,
                    step: 0.01,
                    value: ratio,
                  }}
                  value={ratio}
                  onInput={slice}
                />
              )}
            </>
          ) : null}
          {!graph && (
            <>
              <small>{t("Вариант")}</small>
              <div className="variantKeys qualityOptions">
                {variants
                  .slice()
                  .sort((a, b) => a - b)
                  .map((v, i) => (
                    <LiquidKey
                      key={v}
                      aria-pressed={n === v && !updated}
                      onClick={() => choose(path, v)}
                    >
                      {i + 1}
                    </LiquidKey>
                  ))}
              </div>
            </>
          )}
        </div>
        {invalid ? (
          <p role="alert">{t("Проверь данные")}</p>
        ) : (
          result && (
            <>
              <div className="schoolResult" aria-live="polite">
                <small>
                  {t(
                    graph && raw.includes("=")
                      ? "Пересечения на видимом интервале, приближённо"
                      : "Ответ|Відповідь",
                  )}
                </small>
                <MathText value={result.answer} />
                {cut && geometry && (
                  <MathText
                    value={
                      "S_{z}\\approx " +
                      fmt(geometry.area, 4) +
                      (ball
                        ? " ,\\quad r_{z}\\approx " +
                          fmt(Math.sqrt(geometry.area / Math.PI), 4)
                        : "")
                    }
                  />
                )}
              </div>
            </>
          )
        )}
        {is3 && (
          <div className="scienceLayers">
            {switches
              .filter(
                ([key]) =>
                  key !== "cut" &&
                  (key !== "wire" ||
                    solid ||
                    geometry?.scene.mesh.sheets.length),
              )
              .map(([key, name, Icon]) => (
                <button
                  key={key}
                  className="soundSwitch"
                  role="switch"
                  aria-checked={layers[key]}
                  onClick={() => setLayer({ ...layers, [key]: !layers[key] })}
                >
                  <Icon />
                  {t(name)}
                  <i />
                </button>
              ))}
          </div>
        )}
        {!invalid && result && (
          <div className="scienceSteps">
            <small>{t("Объяснение")}</small>
            {!graph && !updated && (
              <>
                <p>{t(unit.goal)}</p>
                <MathText value={base.problem} />
              </>
            )}
            {graph && plotData ? (
              <MathText value={plotData.problem} />
            ) : !updated ? (
              <>
                <p>{t(unit.rule)}</p>
                <MathText value={unit.identity} />
              </>
            ) : (
              <p>{t("Точно вводи значения в поля или двигай ползунки.")}</p>
            )}
            {result.steps.map((s, i) => (
              <MathText value={s} key={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
