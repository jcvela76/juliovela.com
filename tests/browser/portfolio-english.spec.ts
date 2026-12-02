import { expect, test, type Page } from "@playwright/test";
import { getPortfolioProjects } from "../../src/lib/portfolio-projects";
import { portfolioHome, portfolioCase } from "../../src/lib/portfolio-locale";

test.skip(Boolean(process.env.PLAYWRIGHT_BASE_URL), "Local-only unpublished portfolio.");
const en = portfolioHome("en");

async function checkBounds(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const brand = (await page.locator("header").getByRole("link").first().boundingBox())!;
  const controls = await page.locator("header a, header button").all();
  for (const control of controls.slice(1)) {
    if (!await control.isVisible()) continue;
    const box = (await control.boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(brand.x + brand.width);
    expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize()!.width);
    expect(box.height).toBeGreaterThanOrEqual(44);
  }
}

for (const viewport of [{ width: 1440, height: 900 }, { width: 820, height: 1180 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
  test(`English home, four cases, identity and return focus at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    const failures: string[] = [];
    page.on("pageerror", e => failures.push(e.message));
    page.on("response", r => { if (r.status() >= 400) failures.push(`${r.status()} ${new URL(r.url()).pathname}`); });
    await page.goto(en);
    await expect(page.locator("#inicio")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Digital products, marketing technology and applied AI.");
    await expect(page.getByTestId("glass-slabs")).toHaveAttribute("data-phase", "scroll");
    await checkBounds(page);
    await expect(page.getByText("At NYT since 2016")).toBeVisible();
    await expect(page.getByRole("link", { name: "me@juliovela.com" })).toHaveAttribute("href", "mailto:me@juliovela.com");
    for (const project of getPortfolioProjects("en")) {
      const card = page.locator(`#card-${project.id}`);
      await card.scrollIntoViewIfNeeded();
      const y = await page.evaluate(() => scrollY);
      await card.press("Enter");
      await expect(page).toHaveURL(portfolioCase(project.id, "en"));
      await expect(page.locator("#case-heading")).toBeFocused();
      await expect(page.locator("#case-heading")).toHaveText(project.title);
      await expect(page.getByText(project.contribution)).toBeVisible();
      await expect(page.getByText(project.progress)).toBeVisible();
      await expect(page.getByText(project.status)).toBeVisible();
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      await checkBounds(page);
      const identity = page.locator(`[data-project-identity="${project.id}"]`);
      for (const img of await identity.locator("img").all()) {
        await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
      }
      await page.getByRole("link", { name: "All projects", exact: true }).click();
      await expect(card).toBeFocused();
      await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(y, 0);
      await expect(page.getByTestId("glass-slabs")).not.toHaveAttribute("data-phase", "entry");
    }
    expect(failures).toEqual([]);
  });
}

for (const width of [390, 820, 1440]) {
  test(`reciprocal language switching preserves the section and case at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${portfolioHome()}#experiencia`);
    await page.locator("header").getByRole("link", { name: "View in English" }).click();
    await expect(page).toHaveURL(`${en}#experiencia`);
    await expect(page.locator("#experiencia")).toBeFocused();
    await expect(page.locator("#inicio")).toHaveAttribute("lang", "en");
    await page.locator("header").getByRole("link", { name: "Ver en español" }).click();
    await expect(page).toHaveURL(`${portfolioHome()}#experiencia`);
    await expect(page.locator("#experiencia")).toBeFocused();
    for (const project of getPortfolioProjects("en")) {
      await page.locator(`#card-${project.id}`).click();
      await expect(page).toHaveURL(portfolioCase(project.id));
      await expect(page.locator("#case-heading")).toBeFocused();
      await page.getByRole("link", { name: "View in English" }).click();
      await expect(page).toHaveURL(portfolioCase(project.id, "en"));
      await expect(page.locator("#case-heading")).toBeFocused();
      await page.getByRole("link", { name: "Ver en español" }).click();
      await expect(page).toHaveURL(portfolioCase(project.id));
      await expect(page.locator("#case-heading")).toBeFocused();
      await page.getByRole("link", { name: "Todos los proyectos" }).click();
      await expect(page.locator(`#card-${project.id}`)).toBeFocused();
    }
  });
}

test("English mobile dialog locks scroll, traps focus, closes and navigates home", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto(`${en}#experiencia`);
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  const y = await page.evaluate(() => scrollY);
  await menu.click();
  const dialog = page.getByRole("dialog", { name: "Navigation" });
  await expect(dialog.getByRole("button", { name: "Close menu" })).toBeFocused();
  expect(await dialog.boundingBox()).toEqual({ x: 0, y: 0, width: 320, height: 568 });
  await page.mouse.wheel(0, 500);
  expect(await page.evaluate(() => scrollY)).toBe(y);
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("link", { name: "Ver en español" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("link", { name: "Julio Vela — Home" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("link", { name: "Contact", exact: true })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  expect(await page.evaluate(() => scrollY)).toBe(y);
  await menu.click();
  await dialog.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page.locator("#proyectos")).toBeFocused();
  await menu.click();
  await dialog.getByRole("link", { name: "Julio Vela — Home" }).press("Enter");
  await expect(page.locator("header").getByRole("link", { name: "Julio Vela — Home" })).toBeFocused();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await menu.click();
  await dialog.getByRole("link", { name: "Ver en español" }).click();
  await expect(page).toHaveURL(`${portfolioHome()}#inicio`);
  await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");
  await expect(page.getByRole("dialog")).not.toBeVisible();
});

test("language switching and case navigation work without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 568 } });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:19100${portfolioHome()}`);
  await page.getByRole("link", { name: "View in English" }).click();
  await expect(page.locator("#inicio")).toHaveAttribute("lang", "en");
  await page.locator("#card-flyve").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Connecting runners, with attention to detail");
  await page.getByRole("link", { name: "Ver en español" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Conectar corredores, cuidar los detalles");
  await page.getByRole("link", { name: "Todos los proyectos" }).click();
  await expect(page.locator("#card-flyve")).toBeInViewport();
  await context.close();
});

test("English reduced motion, reload, direct entry and unknown route", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(en);
  await expect(page.getByTestId("glass-slabs")).toHaveAttribute("data-phase", "static");
  await page.reload();
  await expect(page.locator("#inicio")).toHaveAttribute("lang", "en");
  await page.goto(portfolioCase("geo-agro", "en"));
  await page.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page.locator("#card-geo-agro")).toBeFocused();
  expect((await page.goto(`${en}/projects/unknown`))?.status()).toBe(404);
});
