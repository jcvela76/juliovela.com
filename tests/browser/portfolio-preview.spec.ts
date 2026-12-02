import { expect, test, type Page } from "@playwright/test";

const previewPath = "/drafts-preview/portfolio";
const heading = "Productos digitales, tecnología de marketing e IA aplicada.";

test.skip(Boolean(process.env.PLAYWRIGHT_BASE_URL), "This draft is intentionally unavailable on external deployments.");

async function offsets(page: Page) {
  return page.locator("[data-layer]").evaluateAll(layers => layers.map(layer => ({
    y: new DOMMatrix(getComputedStyle(layer).transform).m42,
    travel: Number(layer.getAttribute("data-travel")),
    opacity: getComputedStyle(layer).opacity,
  })));
}

for (const viewport of [{ width: 1920, height: 1080 }, { width: 1440, height: 900 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
  test(`portfolio fits ${viewport.width}px and preserves the approved object`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto(previewPath);
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    await expect(page.getByTestId("glass-slabs")).toHaveAttribute("data-phase", "scroll");
    await expect(page.locator("svg[data-testid=glass-slabs]")).toHaveCount(1);
    await expect(page.locator("[data-layer] polygon")).toHaveCount(9);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(await page.locator("header svg path").evaluateAll(paths => paths.map(p => p.getAttribute("fill"))))
      .toEqual(["#F2CCD1", "#E8A1A9", "#DB6E7B"]);
    const [header, hero] = await Promise.all([page.locator("header").boundingBox(), page.locator('section[aria-labelledby="portfolio-heading"]').boundingBox()]);
    expect(header!.height).toBe(68);
    expect(header!.x).toBe(0);
    expect(header!.width).toBe(viewport.width);
    await expect(page.locator("header")).toHaveCSS("border-bottom-color", "rgb(219, 110, 123)");
    await expect(page.locator("header")).toHaveCSS("border-bottom-width", "1px");
    expect(header!.height + hero!.height).toBeGreaterThanOrEqual(viewport.height);
    const frame = await page.getByTestId("glass-slabs").boundingBox();
    for (const box of await page.locator("[data-layer]").evaluateAll(layers => layers.map(layer => layer.getBoundingClientRect().toJSON()))) {
      expect(box.left).toBeGreaterThanOrEqual(frame!.x);
      expect(box.right).toBeLessThanOrEqual(frame!.x + frame!.width);
      expect(box.top).toBeGreaterThanOrEqual(frame!.y);
      expect(box.bottom).toBeLessThanOrEqual(frame!.y + frame!.height);
    }
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });
}

test("mobile menu is operable by keyboard, Escape and section links", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(previewPath);
  const menu = page.getByRole("button", { name: "Menú" });
  const brand = page.getByRole("link", { name: "Julio Vela — Inicio" });
  const brandBefore = await brand.boundingBox();
  await menu.press("Enter");
  await expect(page.getByRole("navigation", { name: "Principal" })).toBeVisible();
  expect(await page.getByRole("dialog").getByRole("link", { name: "Julio Vela — Inicio" }).boundingBox()).toEqual(brandBefore);
  await expect(page.locator("header")).toHaveCSS("border-bottom-color", "rgb(219, 110, 123)");
  expect((await page.locator("header").boundingBox())!.width).toBe(390);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("navigation").getByRole("link", { name: "Proyectos" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await menu.click();
  await page.getByRole("navigation").getByRole("link", { name: "Experiencia" }).click();
  await expect(page.locator("#experiencia")).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(page).toHaveURL(/#experiencia$/);
});

for (const width of [1440, 390]) {
  test(`scroll is sequential, stationary and reversible at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(previewPath);
    await expect(page.getByTestId("glass-slabs")).toHaveAttribute("data-phase", "scroll");
    const height = await page.locator('section[aria-labelledby="portfolio-heading"]').evaluate(el => (el as HTMLElement).offsetHeight);
    for (const progress of [0.2, 0.5, 0.83, 0.5, 0.2, 0]) {
      await page.evaluate(y => window.scrollTo(0, y), height * progress);
      const windows = [[0.7, 0.96], [0.38, 0.64], [0.06, 0.32]];
      await expect.poll(async () => (await offsets(page)).map((layer, i) => {
        const p = Math.min(1, Math.max(0, (progress - windows[i][0]) / (windows[i][1] - windows[i][0])));
        return Math.abs(layer.y + layer.travel * p) < 2;
      })).toEqual([true, true, true]);
      const sample = await offsets(page);
      expect(sample.every(layer => layer.opacity === "1")).toBe(true);
      expect(sample.filter(layer => layer.y < -1 && layer.y > -layer.travel + 1).length).toBeLessThanOrEqual(1);
      expect(await offsets(page)).toEqual(sample);
    }
    await page.setViewportSize({ width: width === 390 ? 1440 : 390, height: 844 });
    expect((await offsets(page)).every(layer => layer.y === 0)).toBe(true);
    await expect(page.getByTestId("glass-slabs")).not.toHaveAttribute("data-phase", "entry");
  });
}

test("reduced motion stays assembled during scroll and when preferences change", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(previewPath);
  await expect(page.getByTestId("glass-slabs")).toHaveAttribute("data-phase", "static");
  await page.evaluate(() => window.scrollTo(0, 350));
  await expect.poll(async () => (await offsets(page)).map(layer => layer.y)).toEqual([0, 0, 0]);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.getByTestId("glass-slabs")).toHaveAttribute("data-phase", "scroll");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.getByTestId("glass-slabs")).toHaveAttribute("data-phase", "static");
  await expect.poll(async () => (await offsets(page)).map(layer => layer.y)).toEqual([0, 0, 0]);
});

for (const path of ["/", "/en"]) {
  for (const width of [1440, 820, 390]) {
    test(`entrance overlaps in order without fading on ${path} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      // Collect from before hydration, so fast entrances cannot finish before instrumentation.
      await page.addInitScript(() => {
        const samples: { progress: number[]; opacity: string[] }[] = [];
        Object.assign(window, { slabEntrySamples: samples });
        const sample = () => {
          const svg = document.querySelector('[data-testid="glass-slabs"]');
          if (svg?.getAttribute("data-phase") === "entry") {
            const layers = Array.from(svg.querySelectorAll("[data-layer]"));
            samples.push({
              progress: layers.map(layer => 1 + new DOMMatrix(getComputedStyle(layer).transform).m42 / Number(layer.getAttribute("data-travel"))),
              opacity: layers.map(layer => getComputedStyle(layer).opacity),
            });
          }
          if (svg?.getAttribute("data-phase") !== "scroll") requestAnimationFrame(sample);
        };
        requestAnimationFrame(sample);
      });
      await page.goto(path);
      await expect(page.getByTestId("glass-slabs")).toHaveAttribute("data-phase", "scroll");
      const samples = await page.evaluate(() => (window as unknown as {
        slabEntrySamples: { progress: number[]; opacity: string[] }[];
      }).slabEntrySamples);
      expect(samples.length).toBeGreaterThan(0);
      expect(samples.some(({ progress }) => progress.every(p => p > 0.001 && p < 0.999))).toBe(true);
      for (const { progress: [bottom, middle, top], opacity } of samples) {
        expect(bottom + 0.00001).toBeGreaterThanOrEqual(middle);
        expect(middle + 0.00001).toBeGreaterThanOrEqual(top);
        expect(opacity).toEqual(["1", "1", "1"]);
      }
      expect((await offsets(page)).map(layer => layer.y)).toEqual([0, 0, 0]);
    });
  }
}

test("initial entrance is not replayed by anchors", async ({ page }) => {
  await page.goto(previewPath);
  await expect(page.getByTestId("glass-slabs")).toHaveAttribute("data-phase", "scroll");
  await page.getByRole("link", { name: "Proyectos", exact: true }).last().click();
  await page.getByRole("link", { name: "Julio Vela — Inicio" }).click();
  await expect(page.getByTestId("glass-slabs")).not.toHaveAttribute("data-phase", "entry");
  await expect.poll(async () => (await offsets(page)).every(layer => layer.y === 0)).toBe(true);
});

test("scroll takes control if the entrance is interrupted", async ({ page }) => {
  await page.goto(previewPath, { waitUntil: "domcontentloaded" });
  await expect(page.getByTestId("glass-slabs")).toHaveAttribute("data-phase", "entry");
  await page.evaluate(() => window.scrollTo(0, 100));
  await expect(page.getByTestId("glass-slabs")).toHaveAttribute("data-phase", "scroll");
  expect((await offsets(page)).every(layer => Number.isFinite(layer.y) && layer.opacity === "1")).toBe(true);
});

for (const width of [1440, 390]) {
  test(`fresh entry and reload ignore zero-displacement scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${previewPath}#inicio`, { waitUntil: "domcontentloaded" });
    const slabs = page.getByTestId("glass-slabs");
    for (let visit = 0; visit < 2; visit++) {
      if (visit) await page.reload({ waitUntil: "domcontentloaded" });
      await expect(slabs).toHaveAttribute("data-phase", "entry");
      await page.evaluate(() => window.dispatchEvent(new Event("scroll")));
      await expect(slabs).toHaveAttribute("data-phase", "entry");
      await expect(slabs).toHaveAttribute("data-phase", "scroll");
      expect((await offsets(page)).map(layer => layer.y)).toEqual([0, 0, 0]);
    }
  });

  test(`section reload defers entrance until first return at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${previewPath}#experiencia`);
    await page.reload();
    const slabs = page.getByTestId("glass-slabs");
    await expect(slabs).toHaveAttribute("data-phase", "scroll");
    expect(await page.evaluate(() => scrollY)).toBeGreaterThan(100);
    await page.getByRole("link", { name: "Julio Vela — Inicio" }).click();
    await expect(slabs).toHaveAttribute("data-phase", "entry");
    await expect(slabs).toHaveAttribute("data-phase", "scroll");
    await page.getByRole("link", { name: "Proyectos", exact: true }).last().click();
    await page.getByRole("link", { name: "Julio Vela — Inicio" }).click();
    await expect(slabs).toHaveAttribute("data-phase", "scroll");
    expect((await offsets(page)).map(layer => layer.y)).toEqual([0, 0, 0]);
  });
}

test("restored scroll keeps unseen entry pending and manual return plays it", async ({ page }) => {
  await page.goto(previewPath);
  const slabs = page.getByTestId("glass-slabs");
  await expect(slabs).toHaveAttribute("data-phase", "scroll");
  await page.evaluate(() => window.scrollTo(0, 500));
  await page.reload();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(500);
  await expect(slabs).toHaveAttribute("data-phase", "scroll");
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(slabs).toHaveAttribute("data-phase", "entry");
  await expect(slabs).toHaveAttribute("data-phase", "scroll");
});

test("without JavaScript, copy, navigation and assembled slabs remain available", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:19100${previewPath}`);
  await expect(page.getByRole("heading", { name: heading })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Principal" })).toBeVisible();
  expect((await offsets(page)).every(layer => layer.y === 0)).toBe(true);
  await context.close();
});
