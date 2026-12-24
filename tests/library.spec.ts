import { test, expect, type Page } from "@playwright/test";

test.use({
  channel: "chrome",
  baseURL: "http://localhost:5180",
  reducedMotion: "reduce",
});
async function printed(page: Page, number: number) {
  const canvas = page.locator('.pdfPaper[data-page="' + number + '"] canvas');
  await expect(canvas).toBeVisible({ timeout: 12000 });
  expect(
    await canvas.evaluate((el: HTMLCanvasElement) => {
      const sample = document.createElement("canvas");
      sample.width = sample.height = 150;
      const ctx = sample.getContext("2d")!;
      ctx.drawImage(el, 0, 0, 150, 150);
      return ctx
        .getImageData(0, 0, 150, 150)
        .data.filter((x, i) => i % 4 === 0 && x < 220).length;
    }),
  ).toBeGreaterThan(15);
}
test("a lesson opens original exercises, solutions and the scanned spread on demand", async ({
  page,
}) => {
  const errors: string[] = [],
    requests: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("request", (r) => {
    if (r.url().endsWith(".pdf")) requests.push(r.url());
  });
  await page.goto("/analysis/limits/sequences");
  await page.locator("#boot").waitFor({ state: "detached" });
  await page.locator(".localeToggle:visible").last().click();
  await page.locator(".localeMenu:visible button[lang=" + "uk" + "]").click();
  await page.locator(".pin3").click();
  const links = page.locator(".readingLink:visible");
  expect(requests).toHaveLength(0);
  await links.first().click();
  await printed(page, 90);
  await expect(page.locator(".bookPicker select")).toHaveValue("calculus");
  await page.keyboard.press("ArrowRight");
  await printed(page, 91);
  const w = await page.locator(".pdfPaper").evaluate((el) => el.clientWidth);
  await page.getByLabel("Збільшити", { exact: true }).click();
  await expect
    .poll(() => page.locator(".pdfPaper").evaluate((el) => el.clientWidth))
    .toBeGreaterThan(w);
  await page.keyboard.press("Escape");
  await expect(page.locator("#part3")).toBeVisible();
  await links.nth(1).click();
  await printed(page, 92);
  await expect(page.locator(".nowReading")).toContainText("Відповіді · 02");
  await page.keyboard.press("Escape");
  await links.filter({ hasText: "4.3" }).click();
  await printed(page, 66);
  await expect(page.locator(".nowReading")).toContainText("130–131");
  await page.locator(".closeBook").click();
  await links.last().click();
  await printed(page, 202);
  await expect(page.locator(".originalPdf")).toHaveAttribute(
    "href",
    "/sources/problems.pdf#page=202",
  );
  await page.keyboard.press("Escape");
  await page.locator(".pin1").click();
  await links.first().click();
  await printed(page, 14);
  expect(errors).toEqual([]);
});
test("mobile library and chapter search, both subjects and languages", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/algebra/matrices");
  await page.locator("#boot").waitFor({ state: "detached" });
  await page.locator(".graphTop .materialKey").click();
  await printed(page, 4);
  await expect(page.locator(".bookPicker option")).toHaveCount(6);
  await page.locator(".bookPicker select").selectOption("geometry");
  await page.locator(".tocToggle").click();
  await page.locator(".bookFilter input").fill("определители");
  await page.locator(".bookTasks button").first().click();
  await printed(page, 77);
  await page.locator(".pageTools input").fill("180");
  await page.locator(".pageTools input").press("Enter");
  await printed(page, 180);
  await expect(page.getByLabel("Следующая страница")).toBeDisabled();
  expect(
    await page
      .locator(".shelf")
      .evaluate((el) => el.scrollWidth <= el.clientWidth),
  ).toBeTruthy();
  await page.keyboard.press("Escape");
  await page.keyboard.press("Control+k");
  await page.locator(".query input").fill("ряди Фур’є");
  await page.keyboard.press("Enter");
  await printed(page, 308);
  await expect(page.locator(".originalPdf")).toHaveAttribute(
    "href",
    "/sources/ru/problems.pdf#page=308",
  );
  await expect(page.locator(".nowReading")).toContainText("Ряды Фурье");
});

for (const [lang, sheet, title] of [
  ["ru", 30, "Лопитал"],
  ["de", 30, "Regel von Bernoulli"],
  ["en", 29, "Hôpital"],
  ["uk", 28, "Лопітал"],
] as const) {
  test(
    "Open localized lecture and school theory · " + lang,
    async ({ page }) => {
      test.setTimeout(60000);
      await page.addInitScript(
        (l) => localStorage.setItem("language", l),
        lang,
      );
      await page.goto("/analysis/derivatives/hospital");
      await page.locator("#boot").waitFor({ state: "detached" });
      await page.locator(".pin1").click();
      await page.locator(".readingLink:visible").first().click();
      await printed(page, sheet);
      const prefix = lang === "uk" ? "/sources/" : "/sources/" + lang + "/";
      await expect(page.locator(".originalPdf")).toHaveAttribute(
        "href",
        prefix + "analysis.pdf#page=" + sheet,
      );
      await expect(page.locator(".pdfPaper")).toHaveAttribute("lang", lang);
      await expect(page.locator(".pdfText")).toContainText(title);
      await page.goto("/school/geometry/figures/quadrilaterals/1");
      await page.locator("#boot").waitFor({ state: "detached" });
      await page.locator(".pinFace").nth(1).click();
      await page.locator(".sourcePicker .bookJump").click();
      await printed(page, 48);
      await expect(page.locator(".originalPdf")).toHaveAttribute(
        "href",
        prefix +
          (lang === "uk"
            ? "school/g-1.pdf#page=24"
            : "schoolGeometry.pdf#page=48"),
      );
    },
  );
}
test("A translated problem book navigates individual sheets", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem("language", "de"));
  await page.goto("/algebra/curves/conic-reduction");
  await page.locator("#boot").waitFor({ state: "detached" });
  await page.locator(".pin1").click();
  await page.locator(".readingLink:visible").last().click();
  await printed(page, 114);
  await page.keyboard.press("ArrowRight");
  await printed(page, 115);
  await expect(page.locator(".originalPdf")).toHaveAttribute(
    "href",
    "/sources/de/problems.pdf#page=115",
  );
  await expect(page.locator(".pageTools input")).toHaveAttribute("max", "480");
});
test("a slow page shows the flipping book and then turns over", async ({
  page,
}) => {
  await page.goto("/analysis/limits");
  await page.locator(".materialKey").first().click();
  const sheet = (n: number) =>
    page.locator('.pdfPaper[data-page="' + n + '"] canvas');
  await expect(sheet(12)).toBeVisible({ timeout: 20000 });
  let go = () => {};
  const wait = new Promise<void>((resolve) => (go = resolve));
  await page.route(/\/assets\/books\/|\.pdf/, async (route) => {
    await wait;
    await route.continue();
  });
  const field = page.locator(".pageTools input");
  await field.fill("33");
  await field.press("Enter");
  await expect(page.locator(".bookWait")).toHaveText("Загрузка · 33");
  await expect(page.locator(".flipBook")).toBeVisible();
  go();
  await expect(sheet(33)).toBeVisible({ timeout: 20000 });
  await expect(page.locator(".bookWait")).toHaveCount(0);
  await expect(page.locator(".pdfLeaf canvas")).toHaveCount(0);
});
