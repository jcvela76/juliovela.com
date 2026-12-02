import { expect, test } from "@playwright/test";
import { portfolioProjects, portfolioRoot } from "../../src/lib/portfolio-projects";

test.skip(Boolean(process.env.PLAYWRIGHT_BASE_URL), "Local-only draft; never audit a deployed target here.");

for (const viewport of [{ width: 1440, height: 900 }, { width: 800, height: 900 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
  test(`four case round trips, identities and focus at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    const failures: string[] = [];
    page.on("pageerror", error => failures.push(error.message));
    page.on("response", response => { if (response.status() >= 400) failures.push(`${response.status()} ${new URL(response.url()).pathname}`); });
    await page.goto(`${portfolioRoot}#proyectos`);
    const projectsIntro = page.locator("#proyectos > div").filter({ has: page.locator("#projects-heading") });
    await expect(projectsIntro).toHaveCSS("border-top-width", "0px");
    await expect(projectsIntro).toHaveCSS("padding-top", "20px");
    await expect(page.locator("#proyectos")).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(page.locator("#card-itsenjoyable")).toHaveCSS("border-top-width", "1px");
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.fonts.check('52px "Portfolio Fraunces"'))).toBe(true);
    for (const project of portfolioProjects) {
      const card = page.locator(`#card-${project.id}`);
      await card.scrollIntoViewIfNeeded();
      await card.focus();
      const originY = await page.evaluate(() => scrollY);
      await card.press("Enter");
      await expect(page).toHaveURL(`${portfolioRoot}/proyectos/${project.id}`);
      await expect(page.locator("#case-heading")).toBeFocused();
      const header = await page.locator("header").boundingBox();
      expect(header!.x).toBe(0);
      expect(header!.width).toBe(viewport.width);
      expect(header!.height).toBe(68);
      await expect(page.locator("header")).not.toContainText("TECH SOLUTIONS");
      await expect(page.locator("header")).toHaveCSS("border-bottom-color", "rgb(219, 110, 123)");
      await expect(page.getByText(project.contribution)).toBeVisible();
      await expect(page.getByText(project.progress)).toBeVisible();
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      const identity = page.locator(`[data-project-identity="${project.id}"]`);
      for (const img of await identity.locator("img").all()) {
        await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
        const box = await img.boundingBox();
        const panel = await identity.boundingBox();
        expect(box!.x).toBeGreaterThanOrEqual(panel!.x);
        expect(box!.x + box!.width).toBeLessThanOrEqual(panel!.x + panel!.width);
      }
      await page.getByRole("link", { name: "Todos los proyectos" }).click();
      await expect(card).toBeFocused();
      await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(originY, 0);
      await expect(page.getByTestId("glass-slabs")).not.toHaveAttribute("data-phase", "entry");
    }
    expect(failures).toEqual([]);
  });
}

test("direct case, browser history, modified clicks and unknown routes", async ({ page, context }) => {
  await page.goto(`${portfolioRoot}/proyectos/geo-agro`);
  await page.getByRole("link", { name: "Proyectos", exact: true }).click();
  const card = page.locator("#card-geo-agro");
  await expect(card).toBeFocused();
  await card.click();
  await expect(page.locator("#case-heading")).toBeFocused();
  await page.goBack();
  await expect(card).toBeFocused();
  const popupPromise = context.waitForEvent("page");
  await card.click({ modifiers: [process.platform === "darwin" ? "Meta" : "Control"] });
  const popup = await popupPromise;
  await expect(popup).toHaveURL(`${portfolioRoot}/proyectos/geo-agro`);
  await popup.close();
  const otherCard = page.locator("#card-flyve");
  await otherCard.click();
  await expect(page.locator("#case-heading")).toBeFocused();
  await page.goBack();
  await expect(otherCard).toBeFocused();
  const response = await page.goto(`${portfolioRoot}/proyectos/no-existe`);
  expect(response?.status()).toBe(404);
});

test("cases and return links work without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 568 } });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:19100${portfolioRoot}#proyectos`);
  await page.locator("#card-flyve").click();
  await expect(page.getByRole("heading", { name: "Conectar corredores, cuidar los detalles" })).toBeVisible();
  await page.getByRole("link", { name: "Todos los proyectos" }).click();
  await expect(page.locator("#card-flyve")).toBeInViewport();
  await context.close();
});

test("the case brand plays the still-unseen hero entrance on first return", async ({ page }) => {
  await page.goto(`${portfolioRoot}#proyectos`);
  await page.locator("#card-spool-mix").click();
  await expect(page.locator("#case-heading")).toBeFocused();
  await page.getByRole("link", { name: "Julio Vela — Inicio" }).click();
  await expect(page).toHaveURL(`${portfolioRoot}#inicio`);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(page.getByTestId("glass-slabs")).toHaveAttribute("data-phase", "entry");
  await expect(page.locator("#card-spool-mix")).not.toBeFocused();
});
