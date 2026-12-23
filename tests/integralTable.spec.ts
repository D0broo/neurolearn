import { test, expect } from "@playwright/test";

test.use({
  channel: "chrome",
  baseURL: "http://localhost:5180",
  reducedMotion: "reduce",
});
for (const [lang, label] of Object.entries({
  uk: "Теорія",
  ru: "Теория",
  en: "Theory",
  de: "Theorie",
})) {
  test("integral reference in " + lang, async ({ page }) => {
    await page.setViewportSize({
      width: lang === "uk" || lang === "de" ? 375 : 1360,
      height: 880,
    });
    await page.addInitScript((lang) => {
      localStorage.setItem("language", lang);
      localStorage.setItem(
        "neurolearn.atmosphere",
        JSON.stringify({ night: lang === "uk" || lang === "en" }),
      );
    }, lang);
    await page.goto("/analysis/integrals/primitive");
    await page.locator("#boot").waitFor({ state: "detached" });
    await page
      .getByText(label, { exact: true })
      .first()
      .click({ timeout: 4000 });
    const table = page.locator(".integralReference");
    await expect(table.locator("td:first-child")).toHaveCount(25);
    await expect(table.locator("tbody")).toHaveCount(4);
    await expect(table.locator(".integralCondition").first()).toBeVisible();
    await table.locator("summary").click();
    await expect(table.locator("details .formula")).toHaveCount(2);
    await page.evaluate(() => document.fonts.ready);
    expect(
      await table.evaluate((t) => t.scrollWidth <= t.clientWidth + 1),
    ).toBe(true);
  });
}
