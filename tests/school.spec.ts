import { test, expect } from "@playwright/test";
import assert from "node:assert/strict";
import katex from "katex";
import { readFileSync, statSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { furtherTheory } from "../src/school/furtherTheory";
import { grades, routes } from "../src/school/grades";
import { pathFor, fields } from "../src/school/catalog";
import { reading, numberOf } from "../src/school/readings";
import { bookDimensions } from "../src/school/deeper";
import { toolFor, investigate } from "../src/school/tools";
import { buildScene } from "../src/school/mesh";
import { schoolTopics } from "../src/school/course";
import { Drawing } from "../src/school/Diagram";
import {
  chapterInfo,
  schoolBooks,
  schoolBookIds,
  schoolVolume,
} from "../src/school/books";

test.use({
  channel: "chrome",
  baseURL: "http://localhost:5180",
  reducedMotion: "reduce",
});

const languages = ["ru", "uk", "en", "de"];
const notesFor = (code: string): Record<string, string> =>
  JSON.parse(readFileSync("src/school/notes." + code + ".json", "utf8"));
test("All four school translations have unique lessons and complete theory", () => {
  const lessons = Object.values(schoolTopics).flatMap((t) =>
    t.lessons.map((l) => l.school!),
  );
  const keys = lessons.map((l) => l.title).sort();
  expect(new Set(keys).size).toBe(139);
  expect(new Set(lessons.map(numberOf)).size).toBe(139);
  for (const lang of languages) {
    const notes = notesFor(lang);
    const text = JSON.parse(
      readFileSync("src/school/theory/" + lang + ".json", "utf8"),
    );
    expect(Object.keys(text)).toHaveLength(139);
    expect(new Set(Object.values(text)).size).toBe(139);
    for (const u of lessons) {
      const explanation = text[numberOf(u)];
      assert.ok(
        explanation?.trim().length > 28 && explanation !== notes[u.title],
        lang + " " + u.title,
      );
      assert.doesNotMatch(explanation, /�|⁇|<|>|^undefined$/);
      if (lang !== "ru" && lang !== "uk")
        assert.doesNotMatch(explanation, /[а-яёїіє]/iu);
    }
    const dict =
      lang === "ru"
        ? {}
        : JSON.parse(
            readFileSync("src/school/locales/" + lang + ".json", "utf8"),
          );
    expect(Object.keys(notes).sort()).toEqual(keys);
    for (const u of lessons) {
      const note = notes[u.title];
      assert.ok(
        note?.trim() &&
          note !== u.goal &&
          note !== dict[u.goal] &&
          note !== dict[u.rule],
        lang + " " + u.title,
      );
      assert.doesNotMatch(note, /�|⁇|\\undefined/);
      if (lang !== "ru" && lang !== "uk")
        assert.doesNotMatch(note, /[а-яіїєё]/iu);
    }
  }
});
test("Extra sections refer to school lessons and render in all languages", () => {
  const ids = new Set(
    Object.values(schoolTopics).flatMap((t) =>
      t.lessons.map((l) => numberOf(l.school!)),
    ),
  );
  for (const [key, sections] of Object.entries(furtherTheory)) {
    assert.ok(ids.has(+key));
    for (const { page, title, math } of sections!) {
      assert.ok(page >= 4 && page <= 548);
      assert.deepEqual(Object.keys(title).sort(), [...languages].sort());
      for (const line of math)
        katex.renderToString(line, { throwOnError: true, strict: "error" });
    }
  }
});
test("Recompute key textbook results and verify their lesson assignments", () => {
  const units = Object.values(schoolTopics).flatMap((t) =>
    t.lessons.map((l) => l.school!),
  );
  const check = (title: string, page: number, answer: string) => {
    const problem = reading(units.find((u) => u.title === title)!);
    expect(problem.page).toBe(page);
    expect(problem.math.at(-1)).toContain(answer);
  };
  check("Деление с остатком", 5, "r=" + (8 % 3));
  check("Скорость и время", 10, "v_1=" + (24 * 3) / 4);
  check("Площадь трапеции", 463, "=" + (((6 + 12) / 2) * Math.hypot(6, 8)) / 2);
  check(
    "Апофема и боковая поверхность",
    490,
    "=" + Math.round(64 + 64 / Math.cos(Math.PI / 3)),
  );
  const p = 4 / Math.tan(Math.PI / 6),
    q = 4 / Math.tan(Math.PI / 3);
  check(
    "Угол между прямой и плоскостью",
    472,
    "=" +
      Math.round(3 * (p * p + q * q - 2 * p * q * Math.cos((2 * Math.PI) / 3))),
  );
  const frac = reading(
    units.find((u) => u.title === "Сложение рациональных дробей")!,
  );
  expect(frac.page).toBe(42);
  expect(frac.math.at(-1)).toBe("\\frac{2a+2}{b+2}");
  for (const a of [-3, 0, 5])
    for (const b of [-5, 0, 1, 6])
      expect(a / (b + 2) + (2 + a) / (b + 2)).toBeCloseTo(
        (2 * a + 2) / (b + 2),
      );
});
test("Mobile theory shows formulas and expands examples in place and opens the selected printed page only on request", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => localStorage.setItem("language", "uk"));
  await page.goto("/school/algebra/functions/trigonometry/4");
  await expect(page.locator("#boot")).toHaveCount(0, { timeout: 15000 });
  await page.locator(".pinFace").nth(1).click();
  const table = page.locator(".ruleTable");
  await expect(table.locator(".ruleLine .katex").first()).toBeVisible();
  await expect(table.locator(".ruleLine")).toHaveCount(55);
  const group = table.locator("details").first();
  await group.locator("summary").click();
  await expect(group.locator(".katex").first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
  await page.locator(".sourcePicker select").selectOption({ index: 1 });
  await expect(page.locator(".shelf")).toHaveCount(0);
  await page.getByRole("button", { name: "Відкрити оригінал" }).click();
  await expect(page.locator('.shelf [data-page="76"] canvas')).toBeVisible({
    timeout: 15000,
  });
});
test("Retired language falls back to Russian and theory uses the site font", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem("language", "fr"));
  await page.goto("/school/geometry/figures/quadrilaterals/1");
  await expect(page.locator("#boot")).toHaveCount(0, { timeout: 15000 });
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
  await page.locator(".pinFace").nth(1).click();
  for (const selector of [".nativeText p", ".bookStudy p"])
    await expect(page.locator(".lessonTheory " + selector)).toHaveCSS(
      "font-family",
      /Minecraft Rus/,
    );
  await page.locator(".localeToggle").click();
  await expect(page.locator(".localeRow")).toHaveText([
    /Русский/,
    /Українська/,
    /English/,
    /Deutsch/,
  ]);
});
test("Theory follows the language switch without leaving the lesson", async ({
  page,
}) => {
  test.setTimeout(70000);
  const pdfRequests: string[] = [];
  page.on("request", (r) => {
    if (r.url().includes("/sources/") && r.url().includes(".pdf"))
      pdfRequests.push(r.url());
  });
  await page.goto("/school/geometry/solids/pyramid/2");
  await expect(page.locator("#boot")).toHaveCount(0, { timeout: 15000 });
  await page.locator(".pinFace").nth(1).click();
  const title = "Апофема и боковая поверхность";
  for (const lang of [...languages.slice(1), "ru"]) {
    await page.locator(".localeToggle").click();
    await page.locator('.localeRow[lang="' + lang + '"]').click();
    await expect(page.locator(".lessonTheory .nativeText p")).toHaveText(
      JSON.parse(
        readFileSync("src/school/theory/" + lang + ".json", "utf8"),
      )[134],
    );
    await expect(page.locator(".sourcePicker .bookJump")).toBeVisible();
    expect(pdfRequests).toEqual([]);
    await expect(page.locator(".bookStudy p")).toHaveText(
      notesFor(lang)[title],
    );
    await expect(page.locator(".lessonTitle h1")).toHaveText(
      lang === "ru"
        ? title
        : JSON.parse(
            readFileSync("src/school/locales/" + lang + ".json", "utf8"),
          )[title],
    );
  }
});
test("Every school variant has valid math, translated text, a drawing and an indexed source", () => {
  const locales = ["uk", "en", "de"].map(
    (code) =>
      [
        code,
        JSON.parse(
          readFileSync("src/school/locales/" + code + ".json", "utf8"),
        ),
      ] as const,
  );
  const translated = (s: string) => {
    for (const [lang, d] of locales)
      assert.ok(d[s.split("|")[0]]?.trim(), lang + " " + s);
  };
  const chapters = new Set<number>(),
    urls = new Set<string>();
  for (const grade of grades)
    for (const subject of routes(grade)) {
      translated(subject.title);
      assert.equal(subject.entries.length, 4);
      for (const [url, title] of subject.entries) {
        translated(title);
        const topic = schoolTopics[pathFor(url)];
        assert.ok(topic.lessons.length >= 2);
        for (const l of topic.lessons) {
          const path = pathFor(url) + "/" + l.id;
          assert.ok(!urls.has(path));
          urls.add(path);
          const u = l.school!;
          const { book, printed, page, practice, keyPage } = chapterInfo(
            u.chapter,
          );
          chapters.add(u.chapter);
          assert.ok(page > 0 && page <= schoolBooks[book].pages);
          assert.ok(
            practice >= printed &&
              (u.chapter === 44
                ? practice < 552
                : practice < chapterInfo(u.chapter + 1).printed),
          );
          assert.ok(keyPage >= 1 && keyPage <= 21);
          [u.title, u.rule, u.goal, u.note].forEach(translated);

          const { math, page: source, theory } = reading(u);
          assert.ok(
            source >= 4 &&
              source <= 551 &&
              theory.length &&
              theory.every((n) => n >= 4 && n <= 551),
          );
          assert.equal(l.problem, math[0]);
          assert.equal(l.answer, math.at(-1));
          for (const s of [reading(u).extension, ...math])
            katex.renderToString(s, { throwOnError: true, strict: "error" });
          if (path.includes("/geometry/")) {
            const id = numberOf(u),
              v = u.variant(4),
              tool = toolFor(id, v.diagram);
            assert.ok(tool, path);
            const values =
              bookDimensions[id] ?? tool.controls.map((c) => c.value);
            const result = tool.compute(values);
            for (const s of [result.answer, ...result.steps])
              katex.renderToString(s, { throwOnError: true, strict: "error" });
            const { scene, area } = buildScene(
              result.diagram,
              0.5,
              { cut: true, axes: true, grid: true, measure: true, wire: true },
              id,
            );
            assert.ok(Number.isFinite(area) && scene.mesh.size > 0);
            assert.doesNotMatch(JSON.stringify(scene), /null|NaN/);
            if (id === 132) {
              assert.equal(area, 12);
              assert.match(result.answer, /168/);
            }
            if (id === 136) assert.ok(Math.abs(area - Math.PI * 9) < 1e-6);
          }
          assert.equal(l.practice.length, 5);
          const tasks = new Set<string>();
          for (let n = 2; n <= 9; n++) {
            const v = u.variant(n);
            tasks.add(v.problem);
            for (const value of [u.identity, v.problem, ...v.steps, v.answer]) {
              assert.doesNotMatch(value, /NaN|undefined|Infinity/);
              katex.renderToString(value, {
                throwOnError: true,
                strict: "error",
              });
            }
            const svg = renderToStaticMarkup(
              createElement(Drawing, {
                title: u.title,
                data: v.diagram,
                rotation: 31,
              }),
            );
            assert.doesNotMatch(svg, /NaN|Infinity|undefined/);
          }
          assert.equal(tasks.size, 8, path);
        }
      }
    }
  assert.equal(chapters.size, 44);
  assert.equal(urls.size, 139);
  for (const topic of Object.values(schoolTopics))
    for (const lesson of topic.lessons)
      if (lesson.prerequisite) assert.ok(urls.has(lesson.prerequisite.path));
  for (const book of schoolBookIds) {
    for (let n = 1; n <= schoolBooks[book].pages; n += 24) {
      const { url } = schoolVolume(book, n);
      assert.ok(statSync("public" + url).size < 25 * 1024 * 1024);
    }
  }
});

test("The level switch preserves the four languages and the university catalog", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("#boot")).toHaveCount(0, { timeout: 15000 });
  await page.locator("[data-mode=school]").click();
  await expect(page.locator("[data-grade]")).toHaveCount(0);
  await expect(page.locator(".zone")).toHaveCount(2);
  for (const lang of ["uk", "en", "de", "ru"]) {
    await page.locator(".localeToggle").click();
    await expect(page.locator(".localeRow")).toHaveCount(4);
    await page.locator('.localeRow[lang="' + lang + '"]').click();
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
  }
  await page.locator("[data-mode=uni]").click();
  await expect(page.locator(".zone")).toHaveCount(3);
  await page.locator("[data-mode=school]").click();
  await expect(page).toHaveURL("/school");
});

test("Theme to puzzle, graph, book, dynamic solution and practice", async ({
  page,
}) => {
  test.setTimeout(60000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/school/11");
  await expect(page.locator("#boot")).toHaveCount(0, { timeout: 15000 });
  await page.locator(".zone1").click();
  await expect(page.locator(".piece")).toHaveCount(7);
  await page.locator(".piece").last().click();
  await expect(page).toHaveURL("/school/geometry/solids/prism");
  await page.locator(".branchNav button").nth(2).click();
  await expect(page).toHaveURL("/school/geometry/solids/cone");
  await page.locator(".cell").nth(1).click();
  await expect(page.locator(".lessonTitle h1")).toContainText("Конус");
  await page.locator(".pinFace").nth(1).click();
  await expect(page.locator(".concept .formula")).toBeVisible();
  await expect(page.locator(".study .nativeText p")).toBeVisible();
  await expect(page.locator(".study .pdfPaper")).toHaveCount(0);
  await page.locator(".sourcePicker .bookJump:visible").click();
  await expect(page.locator('.shelf [data-page="147"] canvas')).toBeVisible({
    timeout: 15000,
  });
  await page.keyboard.press("Escape");
  await page.locator(".pinFace").nth(2).click();
  await page.locator(".textbookExample .showSurface").click();
  const r = page.getByLabel("r =", { exact: true });
  await expect(r).toHaveValue("6");
  await expect(page.getByLabel("h =", { exact: true })).toHaveValue("8");
  await expect(page.locator("canvas.schoolFigure")).toBeVisible();
  const result = page.locator(".schoolResult");
  const before = await result.textContent();
  await r.fill("10");
  await expect(result).not.toHaveText(before!);
  await page.locator(".labModes button").last().click();
  await expect(page.locator(".schoolRange").last()).toContainText("z / h");
  await page.locator(".schoolLab .dismiss").click();
  await page.locator(".pinFace").nth(3).click();
  await expect(page.locator(".practice")).toHaveCount(5);
  await page.locator(".practice summary").first().click();
  await expect(
    page.locator(".practice").first().locator("details .formula"),
  ).toHaveCount(3);
  await page.locator(".practice .showSurface").first().click();
  await expect(r).toHaveValue("9");
  await page.locator(".schoolLab .dismiss").click();
  const links = page.locator(".study section:visible .readingLink");
  await links.last().click();
  await expect(page.locator('.shelf [data-page="19"]')).toBeVisible({
    timeout: 14000,
  });
  await page.locator(".closeBook").click();
  await links.nth(1).click();
  await expect(page.locator('.shelf [data-page="151"]')).toBeVisible({
    timeout: 14000,
  });
  expect(errors).toEqual([]);
});
test("Legacy links, standalone lab, graph input and saved models on mobile", async ({
  page,
}) => {
  test.setTimeout(45000);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/school/11/geometry/1/2#lab");
  await expect(page.locator("#boot")).toHaveCount(0, { timeout: 15000 });
  await expect(page).toHaveURL("/school/geometry/solids/prism/2#lab");
  await page.getByLabel("a =", { exact: true }).fill("8.5");
  await page.locator(".storeModel").click();
  await page.goto("/lab#school");
  await expect(page).toHaveURL("/school/lab");
  await expect(page.locator(".independentLab canvas")).toBeVisible();
  await page.locator(".scienceBook button").first().click();
  await page.locator(".schoolShelf button").first().click();
  await expect(page.getByLabel("a =", { exact: true })).toHaveValue("8.5");
  await page.locator(".experimentPick .qualityOptions button").first().click();
  await page.locator(".labModes button").last().click();
  await page.locator(".customExpression input").fill("x^2=4");
  await expect(page.locator(".customPlot .extraTile")).toHaveCount(2);
  await expect(page.locator(".customPlot")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
  await page.locator(".goStudy").click();
  await expect(page.locator(".lessonTitle h1")).toContainText("Аргумент");
});
test("The catalogue has two subjects with seven branches each", () => {
  for (const f of fields) {
    assert.equal(f.units.length, 7);
    assert.equal(f.units.flatMap((b) => b.entries).length, 28);
  }
  assert.equal(investigate("1/x=0", 1, 7).roots.length, 0);
  assert.equal(investigate("x^2=4", 0, 7).roots.length, 2);
});
