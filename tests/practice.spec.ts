import { test, expect } from "@playwright/test";
import assert from "node:assert/strict";
import { question, checkAnswer, readNumber } from "../src/school/answers";
import { pathFor } from "../src/school/catalog";
import { schoolTopics } from "../src/school/course";

test.use({
  channel: "chrome",
  baseURL: "http://localhost:5180",
  reducedMotion: "reduce",
});

test("Every school exercise has one checkable result with unambiguous options", () => {
  let count = 0;
  for (const topic of Object.values(schoolTopics))
    for (const lesson of topic.lessons) {
      lesson.practice.forEach(([, problem, answer], index) => {
        const q = question(lesson.school!, index);
        if (q.type === "choice") {
          assert.equal(q.answer, answer);
          assert.equal(new Set(q.choices).size, 3);
          assert.deepEqual(
            q.choices.filter((s) => checkAnswer(q, s) === "correct"),
            [answer],
            problem,
          );
        } else {
          const { top, bottom } = q.ratio;
          assert.equal(
            checkAnswer(q, String(2n * top) + "/" + String(2n * bottom)),
            "correct",
            problem,
          );
          assert.equal(
            checkAnswer(q, String(top + 1n) + "/" + String(bottom)),
            "retry",
            problem,
          );
          assert.equal(checkAnswer(q, "5/0"), "invalid");
        }
        count++;
      });
    }
  assert.equal(count, 695);
});

test("Equivalent fractions, signs, mixed numbers, rounding and degrees", () => {
  const lookup = (path: string, id: number) =>
    question(schoolTopics[pathFor(path)].lessons[id - 1].school!, 0);
  const sum = lookup("/school/6/algebra/2", 1);
  for (const sample of ["0.5", "0,5", "1 / 2", "2/4", "  +.50 "])
    expect(checkAnswer(sum, sample)).toBe("correct");
  expect(checkAnswer(sum, "0.50000000000000001")).toBe("retry");
  expect(checkAnswer(lookup("/school/5/algebra/2", 3), "1 3/10")).toBe(
    "correct",
  );
  expect(checkAnswer(lookup("/school/5/algebra/2", 3), "1,3")).toBe("correct");
  expect(checkAnswer(lookup("/school/5/geometry/2", 1), "66°")).toBe("correct");
  expect(checkAnswer(lookup("/school/5/algebra/1", 3), "40")).toBe("correct");
  expect(checkAnswer(lookup("/school/6/algebra/4", 1), "−2")).toBe("correct");
  for (const bad of [
    "",
    "1/0",
    "1 0",
    "1/2/3",
    "NaN",
    "0.1.2",
    "1.0x",
    "1+1",
    "1e4",
    "7".repeat(90),
  ])
    expect(readNumber(bad)).toBeNull();
});

test("Feedback and solved tasks survive switching languages, tabs and the lab", async ({
  page,
}) => {
  await page.goto("/school/6/algebra/2/1");
  await expect(page.locator("#boot")).toHaveCount(0, { timeout: 15000 });
  await page.locator(".pinFace").last().click();
  const form = page.locator(".practiceCheck").first(),
    input = form.locator("input");
  await input.fill("1/0");
  await input.press("Enter");
  await expect(form).toHaveAttribute("data-state", "invalid");
  await input.fill("1/3");
  await input.press("Enter");
  await expect(form.locator(".answerHint")).toBeVisible();
  await expect(
    page.locator(".practice").first().locator("details"),
  ).not.toHaveAttribute("open", "");
  await page.locator(".localeToggle").click();
  await page.locator('.localeRow[lang="uk"]').click();
  await expect(form.getByRole("status")).toHaveText("Спробуй ще раз");
  await expect(input).toHaveValue("1/3");
  await input.fill("0,5");
  await input.press("Enter");
  await expect(form.getByRole("status")).toHaveText("Правильно!");
  await expect(page.locator(".practiceMeter")).toContainText("1 / 5");
  await page.locator(".pinFace").nth(1).click();
  await page.locator(".pinFace").last().click();
  await page.locator(".lessonTitle .showSurface").click();
  await page.locator(".schoolLab .dismiss").click();
  await expect(input).toHaveValue("0,5");
  await expect(page.locator(".practiceMeter")).toContainText("1 / 5");
  for (const [i, answer] of ["3/10", "3/14", "3/16", "3/18"].entries()) {
    const next = page
      .locator(".practiceCheck")
      .nth(i + 1)
      .locator("input");
    await next.fill(answer);
    await next.press("Enter");
  }
  await expect(page.locator(".practiceMeter")).toContainText("5 / 5");
  await page.locator(".chapterNav button").last().click();
  await page.locator(".pinFace").last().click();
  await expect(page.locator(".practiceMeter")).toContainText("0 / 5");
});

test("Formula choices on narrow screens support a second attempt", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/school/11/geometry/3/2");
  await expect(page.locator("#boot")).toHaveCount(0, { timeout: 15000 });
  await page.locator(".pinFace").last().click();
  const form = page.locator(".practiceCheck").first();
  const options = form.locator("label");
  const correct =
    schoolTopics[pathFor("/school/11/geometry/3")].lessons[1].practice[0][2];
  const index = await form
    .locator("input")
    .evaluateAll(
      (inputs, answer) =>
        inputs.findIndex((el) => (el as HTMLInputElement).value === answer),
      correct,
    );
  expect(index).toBeGreaterThanOrEqual(0);
  await options.nth((index + 1) % 3).click();
  await form.locator('[type="submit"]').click();
  await expect(form).toHaveAttribute("data-state", "retry");
  await options.nth(index).click();
  await form.locator('[type="submit"]').click();
  await expect(form).toHaveAttribute("data-state", "correct");
  expect(
    await form.evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThan(2);
});
