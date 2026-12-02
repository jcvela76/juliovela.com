import { expect, test } from "@playwright/test";
import { portfolioHome, portfolioLabels } from "../../src/lib/portfolio-locale";

test.skip(Boolean(process.env.PLAYWRIGHT_BASE_URL), "Local-only portfolio draft.");

for (const locale of ["es", "en"] as const) {
  for (const width of [768, 820, 1440]) {
    test(`${locale} header follows visual order with Tab and Shift+Tab at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${portfolioHome(locale)}#inicio`);
      const labels = portfolioLabels[locale];
      const header = page.locator("header");
      const brand = header.getByRole("link", { name: labels.home });
      await expect(brand).toBeFocused();
      const orderedNames = [labels.home, labels.projects, labels.experience, labels.contact, locale === "en" ? "Ver en español" : "View in English"];
      let right = 0;
      for (const name of orderedNames) {
        const link = header.getByRole("link", { name, exact: true });
        const box = (await link.boundingBox())!;
        expect(box.x).toBeGreaterThanOrEqual(right);
        right = box.x + box.width;
      }
      expect(right).toBeLessThanOrEqual(width);
      expect((await header.boundingBox())!.height).toBe(68);
      for (const name of orderedNames.slice(1)) {
        await page.keyboard.press("Tab");
        await expect(header.getByRole("link", { name, exact: true })).toBeFocused();
        await expect(header.getByRole("link", { name, exact: true })).toHaveCSS("outline-width", "2px");
        expect(await page.evaluate(() => scrollY)).toBe(0);
      }
      for (const name of orderedNames.slice(0, -1).reverse()) {
        await page.keyboard.press("Shift+Tab");
        await expect(header.getByRole("link", { name, exact: true })).toBeFocused();
      }
      expect(await page.locator('[tabindex]').evaluateAll(els => els.some(el => Number(el.getAttribute('tabindex')) > 0))).toBe(false);
    });
  }

  test(`${locale} mobile header keeps brand, language and menu keyboard order`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${portfolioHome(locale)}#inicio`);
    const labels = portfolioLabels[locale];
    const header = page.locator("header");
    await expect(header.getByRole("link", { name: labels.home })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(header.getByRole("link", { name: locale === "en" ? "Ver en español" : "View in English" })).toBeFocused();
    await page.keyboard.press("Tab");
    const menu = header.getByRole("button", { name: labels.menu, exact: true });
    await expect(menu).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("button", { name: labels.close })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    expect((await header.boundingBox())!.height).toBe(68);
  });
}

test("mobile no-JavaScript header retains its original top row and inline navigation", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 568 } });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:19100${portfolioHome("en")}`);
  const header = page.locator("header");
  const brand = (await header.getByRole("link", { name: "Julio Vela — Home" }).boundingBox())!;
  const language = (await header.getByRole("link", { name: "Ver en español" }).boundingBox())!;
  expect(language.y).toBe(brand.y);
  expect(language.x).toBeGreaterThan(brand.x + brand.width);
  expect((await page.locator("#portfolio-navigation").boundingBox())!.y).toBeGreaterThanOrEqual(68 - 1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await context.close();
});
