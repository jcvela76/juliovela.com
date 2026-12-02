import { expect, test } from "@playwright/test";

const root = "/drafts-preview/portfolio";
test.skip(Boolean(process.env.PLAYWRIGHT_BASE_URL), "Local-only portfolio draft.");

for (const viewport of [{ width: 320, height: 568 }, { width: 390, height: 844 }, { width: 767, height: 900 }, { width: 768, height: 1024 }, { width: 820, height: 1180 }, { width: 1023, height: 900 }]) {
  test(`stacked hero balances copy and centered glass at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto(root);
    const slabs = page.getByTestId("glass-slabs");
    await expect(slabs).toHaveAttribute("data-phase", "scroll");
    const frame = (await slabs.boundingBox())!;
    const link = (await page.locator("main a[href='#proyectos']").boundingBox())!;
    const hero = (await page.locator("section[aria-labelledby='portfolio-heading']").boundingBox())!;
    const header = (await page.locator("header").boundingBox())!;
    const tablet = viewport.width >= 768;
    const copy = (await page.locator("#portfolio-heading").locator("..").boundingBox())!;
    expect(frame.width).toBe(tablet ? 480 : Math.min(viewport.width - 48, 320));
    expect(frame.height).toBe(tablet ? 384 : 240);
    expect(frame.x + frame.width / 2).toBeCloseTo(viewport.width / 2, 0);
    expect(frame.y - (link.y + link.height)).toBeCloseTo(tablet ? -56 : 20, 0);
    expect(copy.y - hero.y).toBeCloseTo(hero.y + hero.height - (frame.y + frame.height), 0);
    expect(copy.y - hero.y).toBeGreaterThanOrEqual(tablet ? 64 : 40);
    expect(frame.x).toBeGreaterThanOrEqual(0);
    expect(frame.x + frame.width).toBeLessThanOrEqual(viewport.width);
    expect(frame.y + frame.height).toBeLessThanOrEqual(hero.y + hero.height);
    expect(hero.height + header.height).toBeGreaterThanOrEqual(viewport.height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(slabs).toHaveAttribute("viewBox", "0 0 600 620");
    await expect(slabs).toHaveAttribute("preserveAspectRatio", "xMidYMid meet");
    const layerBoxes = await page.locator("[data-layer]").evaluateAll(layers => layers.map(el => el.getBoundingClientRect().toJSON()));
    if (tablet) {
      const visibleGap = Math.min(...layerBoxes.map(box => box.top)) - (link.y + link.height);
      expect(visibleGap).toBeGreaterThanOrEqual(24);
      expect(visibleGap).toBeLessThan(110);
    }
    for (const box of layerBoxes) {
      expect(box.top).toBeGreaterThanOrEqual(frame.y);
      expect(box.bottom).toBeLessThanOrEqual(frame.y + frame.height);
    }
  });
}

for (const width of [1024, 1440]) {
  test(`glass frame retains the existing desktop layout at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(root);
    const slabs = page.getByTestId("glass-slabs");
    const frame = (await slabs.boundingBox())!;
    const hero = (await page.locator("section[aria-labelledby='portfolio-heading']").boundingBox())!;
    expect(frame.width).toBeCloseTo(width * 0.4, 1);
    expect(frame.height).toBe(hero.height);
    expect(frame.x).toBeCloseTo(width * 0.6, 1);
    expect(frame.y).toBe(hero.y);
  });
}
