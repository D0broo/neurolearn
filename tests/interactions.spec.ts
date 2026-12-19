import { expect, test } from "@playwright/test";
test.use({ channel: "chrome", baseURL: "http://localhost:5180" });
test("spring grid reacts and the spherical puzzle responds to dragging", async ({
  page,
}) => {
  await page.goto("/analysis");
  await expect(page.locator("#boot")).toHaveCount(0, { timeout: 12000 });
  await page.mouse.move(300, 163);
  await page.mouse.down();
  const count = () =>
    page.locator(".drift").evaluate((el: HTMLCanvasElement) => {
      const bytes = el.getContext("2d")!.getImageData(120, 110, 360, 300).data;
      let n = 0;
      for (let i = 3; i < bytes.length; i += 4) if (bytes[i] > 20) n++;
      return n;
    });
  await expect.poll(count).toBeGreaterThan(60);
  await page.mouse.up();
  const globe = page.locator(".orb[data-ready=true] .globe");
  await expect(globe).toBeVisible();
  await expect(page.locator(".piece")).toHaveCount(4);
  await page.waitForTimeout(1450);
  const box = (await globe.boundingBox())!;
  const x = box.x + box.width * 0.5,
    y = box.y + box.height * 0.5;
  await page.mouse.move(x, y);
  await expect(page.locator(".piece:enabled").nth(1)).toHaveAttribute(
    "data-lit",
    "true",
  );
  await page.mouse.down();
  await page.mouse.move(x + box.width * 0.4, y + 45, { steps: 10 });
  await page.mouse.up();
  await expect(page).toHaveURL("/analysis");
  await expect(page.locator(".fracture")).toHaveCount(0);
  await page.locator(".spinTools button").click();
  await page.waitForTimeout(950);
  await page.mouse.move(x, y);
  await expect(page.locator(".piece:enabled").nth(1)).toHaveAttribute(
    "data-lit",
    "true",
  );
});
test.describe("touch background", () => {
  test.use({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
    reducedMotion: "no-preference",
  });

  test("holding and rotating vectors leaves the background alone", async ({
    page,
  }) => {
    await page.goto("/lab");
    await expect(page.locator("#boot")).toHaveCount(0, { timeout: 12000 });
    await page.locator(".benchTabs button").last().tap();
    const model = page.locator(".benchDrawing canvas");
    await expect(model).toBeVisible();
    const box = (await model.boundingBox())!;
    const x = box.x + box.width / 2,
      y = box.y + box.height / 3;
    const background = () =>
      page.evaluate(() => {
        const grid = document.querySelector<HTMLCanvasElement>(".drift")!;
        const pixels = grid
          .getContext("2d")!
          .getImageData(0, 0, grid.width, grid.height);
        return {
          gridVisible: pixels.data.some(Boolean),
          terrain:
            document.querySelector<HTMLElement>(".terrain")!.style.translate,
        };
      });
    const view = () => model.evaluate((c: HTMLCanvasElement) => c.toDataURL());
    const initial = await background();
    expect(initial.gridVisible).toBe(false);
    await page.locator(".benchHead h1").tap();
    await page.waitForTimeout(100);
    expect(await background()).toEqual(initial);
    const before = await view();
    const session = await page.context().newCDPSession(page);
    await session.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x, y }],
    });
    await page.waitForTimeout(650);
    expect(await background()).toEqual(initial);
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: x + 65, y: y + 45 }],
    });
    await expect.poll(async () => (await view()) !== before).toBe(true);
    await session.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    expect(await background()).toEqual(initial);
  });
});

for (const width of [390, 1366]) {
  test(
    "voxel picking and preserving solution at " + width,
    async ({ page: p }) => {
      await p.setViewportSize({ width, height: 844 });
      await p.goto("/analysis/limits/function");
      await expect(p.locator("#boot")).toHaveCount(0, { timeout: 12000 });
      const canvas = p.locator(".anatomy");
      await expect(canvas).toBeVisible();
      await p.waitForTimeout(1100);
      const sample = () =>
        canvas.evaluate((el: HTMLCanvasElement) =>
          el
            .getContext("2d")!
            .getImageData(el.width * 0.15, el.height * 0.4, 160, 130)
            .data.reduce((s, x) => s + x, 0),
        );
      const start = await sample();
      await expect.poll(sample).not.toBe(start);
      const pick = async (x: number, y: number, part: number) => {
        const bounds = (await canvas.boundingBox())!;
        const vertical = bounds.width < bounds.height;
        await p.mouse.click(
          bounds.x + bounds.width * (vertical ? 1 - y : x),
          bounds.y + bounds.height * (vertical ? x : y),
        );
        await expect(p.locator("#part" + part)).toBeVisible();
      };
      await pick(0.212, 0.5, 1);
      await expect(p.locator("figure")).toBeVisible();
      await p.keyboard.press("Escape");
      await expect(p.locator(".study")).toBeHidden();
      await pick(0.56, 0.48, 2);
      await p.locator(".walk .primary").click();
      await p.locator(".walk .primary").click();
      await p.locator(".pin3").click();
      await expect(p.locator(".practice").first()).toBeVisible();
      await p.locator(".pin2").click();
      await expect(p.locator(".step")).toHaveCount(1);
      await p.locator(".expandBio").click();
      await expect(p.locator(".study")).toBeHidden();
      await p.keyboard.press("Escape");
      await expect(p).toHaveURL("/analysis/limits");
    },
  );
}
