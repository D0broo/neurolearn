import { extensions } from "../src/encyclopedia/extensions";
import { sections, tableKeys, splitEquation } from "../src/encyclopedia/tables";
import { referenceRows, equationPair } from "../src/lesson/theoryRows";
import { reading, numberOf } from "../src/school/readings";
import { test, expect } from "@playwright/test";
import { readFileSync, readdirSync } from "node:fs";
import katex from "katex";
import { schoolTopics } from "../src/school/course";
import { catalog, normalize, match } from "../src/encyclopedia/catalog";
import { words, labels } from "../src/encyclopedia/labels";
import { labs } from "../src/lesson/labs";
import { models } from "../src/encyclopedia/models";
import { books } from "../src/sources/books";
test.use({
  channel: "chrome",
  baseURL: "http://localhost:5180",
  reducedMotion: "reduce",
});
function schoolTopicsWithUniversity() {
  const topics = { ...schoolTopics };
  for (const area of ["algebra", "analysis", "functional"])
    for (const folder of readdirSync("content/" + area, {
      withFileTypes: true,
    })) {
      if (folder.isDirectory()) {
        const url = "/" + area + "/" + folder.name;
        topics[url] = JSON.parse(
          readFileSync("content" + url + "/topic.json", "utf8"),
        );
      }
    }
  return topics;
}
test("Every entry has valid math, a lesson and a model", () => {
  const topics = schoolTopicsWithUniversity();
  const data = catalog(topics, (s) => s.split("|")[0], labels("ru"));
  const byLesson = new Map(
    data.map((e) => [e.school ? numberOf(e.unit.school!) : e.unit.id, e.path]),
  );
  expect(new Set(extensions.map(([lesson]) => lesson))).toEqual(
    new Set(byLesson.keys()),
  );
  const formulas = new Set(data.map((e) => e.path + "|" + e.math));
  const missing = extensions.filter(
    ([lesson, math]) => !formulas.has(byLesson.get(lesson) + "|" + math),
  );
  expect(missing).toEqual([]);
  const paths = Object.entries(topics).flatMap(([url, topic]) =>
    topic.lessons.map((l) => url + "/" + l.id),
  );
  expect(new Set(data.map((e) => e.id)).size).toBe(data.length);
  expect(new Set(data.map((e) => e.path))).toEqual(new Set(paths));
  console.log(
    "cards",
    data.length,
    "school",
    data.filter((x) => x.school).length,
    "trig",
    data.filter((x) => x.kind === "trig").length,
  );
  for (const path of paths) {
    const cards = data.filter((x) => x.path === path);
    expect(cards.length, path).toBeGreaterThan(1);
    const { unit } = cards[0];
    const rows = referenceRows(
      cards,
      unit.theory,
      unit.school ? reading(unit.school).extension : undefined,
    );
    expect(rows.length, path).toBeGreaterThan(1);
    for (const e of rows) {
      if (unit.school && numberOf(unit.school) === 106)
        expect(e.math).not.toContain("aligned");
      if (e.condition)
        katex.renderToString(e.condition, {
          throwOnError: true,
          strict: "error",
        });
      const pair = equationPair(e.math);
      if (pair)
        for (const side of pair)
          katex.renderToString(side, { throwOnError: true, strict: "error" });
    }
  }
  expect(data.filter((e) => e.examplePage).length).toBeGreaterThanOrEqual(8);
  expect(data.filter((e) => e.kind === "trig").length).toBeGreaterThan(95);
  for (const e of data) {
    if (!e.school && !e.path.endsWith("/surfaces"))
      expect(labs[e.path.split("/").at(-1)!], e.path).toBeTruthy();
    expect(e.source.page, e.title).toBeGreaterThan(0);
    expect(e.source.page, e.title).toBeLessThanOrEqual(
      books[e.source.book].pages,
    );
    expect(e.source.book.startsWith("school")).toBe(e.school);
    for (const tex of [
      e.math,
      e.example,
      e.condition,
      ...(e.proof ?? []),
      ...(e.location && splitEquation(e.math) ? e.math.split("=") : []),
    ])
      if (tex)
        expect
          .soft(
            () =>
              katex.renderToString(tex, {
                throwOnError: true,
                strict: "error",
              }),
            tex,
          )
          .not.toThrow();
  }
  for (const row of Object.values(words))
    expect(row.filter(Boolean)).toHaveLength(4);
  expect(normalize("x²")).toBe(normalize("x^{2}"));
  expect(normalize("∫ sin(x) dx")).toBe(normalize(String.raw`\int \sin x\,dx`));
  expect(match(data, "∫ sin(x) dx")[0].kind).toBe("integral");
  expect(match(data, "производная синуса")[0].title).toBe("Синус");
  expect(
    match(
      data.filter((e) => e.kind === "integral"),
      "sin",
    )[0].title,
  ).toBe("Синус");
  expect(match(data, "a²+b²=c²")[0].title).toBe("Теорема Пифагора");
  expect(match(data, "∫ x² dx")[0].kind).toBe("integral");
  expect(match(data, "Пифагора")[0].kind).toBe("theorem");
  expect(match(data, "sin²x+cos²x")[0].kind).toBe("trig");
});
test("All interactive pairs agree with numerical differentiation on the slider range", () => {
  for (const [tex, a, b, F, f] of Object.values(models)) {
    katex.renderToString(tex, { throwOnError: true });
    for (let i = 0; i <= 20; i++) {
      const x = a + ((b - a) * i) / 20,
        h = 1e-6;
      expect((F(x + h) - F(x - h)) / (2 * h), tex).toBeCloseTo(f(x), 6);
    }
  }
});
test("Open the encyclopedia, keep a favorite, read the original table and visit the model", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem("language", "ru"));
  await page.goto("/");
  await page.locator("#boot").waitFor({ state: "detached" });
  await page.locator(".refKey").click();
  await page.locator(".refRows .refStar").first().click();
  await page.locator(".refRail button").nth(1).click();
  await page.reload();
  await expect(page.locator(".refRow")).toHaveCount(1);
  await page.locator(".refSource").first().click();
  await expect(page.locator('.pdfPaper[data-page="26"] canvas')).toBeVisible({
    timeout: 10000,
  });
  await page.keyboard.press("Escape");
  await page.locator(".refLinks button").last().click();
  await expect(page).toHaveURL(/derivative#lab$/);
  await expect(page.locator("dialog[open] canvas").first()).toBeVisible();
  await page.goBack();
  await expect(page.locator(".refRow")).toHaveCount(1);
  await page.locator(".refRail button").first().click();
  await page.locator(".refSearch input").fill("∫ sin(x) dx");
  await page.locator(".refSource").first().click();
  await expect(page.locator('.pdfPaper[data-page="36"] canvas')).toBeVisible();
  await expect(page.locator(".bookPicker select")).toHaveValue("analysis");
});
test("Mobile search and interactive chapter", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => localStorage.setItem("language", "uk"));
  await page.goto("/school");
  await page.locator("#boot").waitFor({ state: "detached" });
  await page.locator(".burgerKey").click();
  await page.locator(".refKey").click();
  await page.locator(".refSearch input").fill("Подвійний інтеграл");
  await expect(page.locator(".refSelect")).toHaveCount(0);
  await page.locator(".refSearch input").fill("Потрійний кут");
  await page.locator(".refSelect").first().click();
  await expect(page.locator(".refDetail h2")).toHaveText("Потрійний кут");
  await page.locator(".refExample h3 button").click();
  await expect(page.locator('.pdfPaper[data-page="79"] canvas')).toBeVisible();
  await page.keyboard.press("Escape");
  await page.locator(".refNotes summary").click();
  await expect(
    page.locator(".refNotes details .formula").first(),
  ).toBeVisible();
  await page.locator(".refPages button").first().click();
  await expect(page.locator(".bookPicker select")).toHaveValue("schoolAlgebra");
  await expect(page.locator('.pdfPaper[data-page="76"] canvas')).toBeVisible();
  await page.keyboard.press("Escape");
  await page.locator(".refBack").click();
  await expect(page.locator(".refSelect").first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
});

test("17 subject tables cover 44 textbook chapters and all lessons exactly once in every language", () => {
  const school = Object.values(schoolTopics).flatMap((t) =>
    t.lessons.map((l) => l.school!),
  );
  expect(new Set(school.map((s) => s.chapter)).size).toBe(44);
  expect(school).toHaveLength(139);
  expect(tableKeys).toHaveLength(17);
  const ids = Object.values(sections).flatMap((table) =>
    table.flatMap(([, ...ids]) => ids),
  );
  expect(ids.toSorted((a, b) => a - b)).toEqual(
    school.map(numberOf).sort((a, b) => a - b),
  );
  const expected = [8, 14, 5, 5, 15, 6, 2, 3, 3, 4, 4, 3, 42, 19, 2, 2, 2];
  const topics = schoolTopicsWithUniversity();
  let primary: string[][] = [];
  for (const lang of ["ru", "uk", "en", "de"] as const) {
    const dict =
      lang === "ru"
        ? {}
        : JSON.parse(
            readFileSync("src/school/locales/" + lang + ".json", "utf8"),
          );
    const t = (v: string) => dict[v.split("|")[0]] ?? v.split("|")[0];
    const cards = catalog(topics, t, labels(lang)).filter((e) => e.school);
    const mapping = cards.map((e) => [
      e.id,
      e.location!.table,
      e.location!.section,
    ]);
    if (lang === "ru") primary = mapping;
    else expect(mapping).toEqual(primary);
    expect(
      tableKeys.map(
        (k) =>
          new Set(
            cards.filter((e) => e.location!.table === k).map((e) => e.path),
          ).size,
      ),
    ).toEqual(expected);
    if (lang !== "ru" && lang !== "uk") {
      expect(
        [
          ...new Set(
            cards
              .flatMap((e) => [e.location!.heading, e.title, e.lesson])
              .filter((v) => /[а-яё]/i.test(v)),
          ),
        ],
        lang,
      ).toEqual([]);
    }
    expect(cards.filter((e) => e.kind === "axiom")).toHaveLength(4);
    expect(
      cards.some(
        (e) =>
          e.location?.table === "planimetry" && e.location.related === "trig",
      ),
    ).toBeTruthy();
  }
});
test("Geometry filters, diagrams, proofs and the original example survive navigation", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem("language", "ru"));
  await page.goto("/encyclopedia?tab=school");
  await page.locator("#boot").waitFor({ state: "detached" });
  await page.locator(".refTableTitle select").selectOption("planimetry");
  await page.locator(".refSearch input").fill("Пифагора");
  await expect(page.locator(".refDetail h2")).toHaveText("Теорема Пифагора");
  await page.locator(".refQuad input").fill("5");
  await expect(page.locator(".refMeasures")).toContainText("50 + 50");
  await page
    .locator(".refScope select")
    .first()
    .selectOption({ label: "Четырёхугольники" });
  await page.locator(".refSearch input").fill("Диагонали параллелограмма");
  await expect(page.locator(".refDetail h2")).toHaveText(
    "Диагонали параллелограмма",
  );
  const range = page.locator(".refQuad input");
  await range.fill("90");
  const measures = await page.locator(".refMeasures span").allTextContents();
  expect(measures[0].split("≈")[1]).toEqual(measures[1].split("≈")[1]);
  await range.fill("45");
  await expect(page.locator(".refMeasures span").first()).not.toHaveText(
    measures[0],
  );
  await page.locator(".refProof summary").click();
  await expect(page.locator(".refProof .formula")).toHaveCount(2);
  await page.reload();
  await expect(page.locator(".refDetail h2")).toHaveText(
    "Диагонали параллелограмма",
  );
  await page.locator(".refSearch input").fill("15√3");
  await page.locator(".refExample h3 button").click({ timeout: 4000 });
  await expect(page.locator(".bookPicker select")).toHaveValue(
    "schoolGeometry",
  );
  await expect(page.locator('.pdfPaper[data-page="49"] canvas')).toBeVisible({
    timeout: 10000,
  });
});
test("Compact navigation opens all tables and shares a bookmark across related sections", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => localStorage.setItem("language", "en"));
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/encyclopedia?tab=school");
  await page.locator("#boot").waitFor({ state: "detached" });
  for (const k of tableKeys) {
    await page.locator(".refMenu").click();
    const menu = page.locator(".refRail");
    expect((await menu.boundingBox())!.y).toBeGreaterThan(
      (await page.locator(".refMenu").boundingBox())!.y,
    );
    await menu.locator('[data-filter="' + k + '"]').click();
    await expect(page).toHaveURL(new RegExp("tab=" + k + "$"));
    await expect(page.locator(".refSelect").first()).toBeVisible();
  }
  await page.locator(".refMenu").click();
  await page.locator('[data-filter="trig"]').click();
  await page.locator(".refScope select").last().selectOption({ index: 5 });
  await page.locator(".refSelect").first().click();
  await page.locator(".refDetail .refStar").click();
  await page.locator(".refRelated").click();
  await expect(page).toHaveURL(/tab=planimetry/);
  await expect(page.locator(".refDetail .refStar")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.locator(".refBack").click();
  await expect(page.locator(".refSelect").first()).toBeVisible();
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
});

test("formula sheet keeps the reference table, lesson details and favorites accessible", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem("language", "uk"));
  await page.goto("/encyclopedia?tab=formula");
  await page.locator("#boot").waitFor({ state: "detached" });
  const cells = page.locator(".squareChart td");
  await expect(cells).toHaveCount(40);
  expect(await cells.allTextContents()).toEqual(
    Array.from({ length: 40 }, (_, i) => String((i + 10) ** 2)),
  );
  await expect(page.locator(".sheetBlock h4").first()).toContainText(
    "скороченого множення",
  );
  const first = page.locator(".sheetLine").first();
  await first.locator(".refStar").click();
  await expect(first.locator(".refStar")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await first.locator(".sheetPick").click();
  await expect(page.locator(".refDetail .refMain")).toBeVisible();
  await page.locator(".refBack").click();
  await expect(page.locator(".refDetail")).toHaveCount(0);
  await page.setViewportSize({ width: 375, height: 812 });
  expect(
    await page
      .locator(".squareChart > div")
      .evaluate((el) => el.scrollWidth <= el.clientWidth),
  ).toBe(true);
  await page.locator(".refScope select").last().selectOption({ index: 1 });
  await expect(page.locator(".squareChart")).toHaveCount(0);
  const path = await page.locator(".refScope select").last().inputValue();
  const lesson = catalog(
    schoolTopicsWithUniversity(),
    (s) => s.split("|")[0],
    labels("ru"),
  ).filter((e) => e.path === path);
  expect(lesson.length).toBeGreaterThan(0);
  await expect(page.locator(".sheetBlock")).toHaveCount(
    new Set(lesson.map((e) => e.title)).size,
  );
  await page.locator(".sheetToggle").click();
  await expect(page.locator(".refRow").first()).toBeVisible();
});

test("reference sheet covers each table and exposes triangle topics", async ({
  page,
}) => {
  const data = catalog(
    schoolTopicsWithUniversity(),
    (s) => s.split("|")[0],
    labels("ru"),
  );
  await page.addInitScript(() => localStorage.setItem("language", "uk"));
  await page.goto("/encyclopedia?tab=formula");
  await page.locator("#boot").waitFor({ state: "detached" });
  const group = page.locator(".refScope select").first();
  for (const key of tableKeys) {
    await group.selectOption(key);
    const expected = data.filter(
      (e) => e.location?.table === key || e.location?.related === key,
    );
    await expect(page.locator(".refLabel output")).toHaveText(
      String(expected.length),
    );
    await page.locator(".sheetBlock").evaluateAll(async (nodes) => {
      for (const node of nodes) {
        node.scrollIntoView({ block: "nearest" });
        await new Promise((resolve) => requestAnimationFrame(resolve));
      }
    });
    await expect(page.locator(".sheetLine")).toHaveCount(expected.length);
    const ids = await page
      .locator(".sheetLine")
      .evaluateAll((nodes) => nodes.map((n) => n.getAttribute("data-entry")));
    expect(ids.sort(), key).toEqual(expected.map((e) => e.id).sort());
  }
  await group.selectOption("/school/geometry/triangles/triangles");
  const lesson = page.locator(".refScope select").last();
  for (const title of [
    "Означення трикутника",
    "Медіани трикутника",
    "Теорема про бісектрису",
    "Площа трикутника",
  ]) {
    await lesson.selectOption({ label: title });
    await expect(
      page.locator(".sheetBlock").getByText(title, { exact: true }),
    ).toHaveCount(1);
  }
});
