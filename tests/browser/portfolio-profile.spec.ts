import { expect, test } from "@playwright/test";

const root = "/drafts-preview/portfolio";
test.skip(Boolean(process.env.PLAYWRIGHT_BASE_URL), "Local-only portfolio draft.");

for (const locale of ["es", "en"]) {
  for (const width of [1440, 820, 390]) {
    test(`NYT contributions have no separator in ${locale} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${root}${locale === "en" ? "/en" : ""}#experiencia`);
      const contributions = page.locator("#experiencia dl");
      await expect(contributions).toHaveCSS("border-top-width", "0px");
      await expect(contributions.locator("dt")).toHaveCount(3);
      await expect(contributions.locator("div").first()).toHaveCSS("margin-top", "20px");
      await expect(page.locator('section[aria-labelledby="working-method-heading"]'))
        .toHaveCSS("border-top-width", "1px");
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    });
  }
}

for (const width of [1440, 800, 390, 320]) {
  test(`experience, contact and footer navigation at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const failures: string[] = [];
    page.on("pageerror", error => failures.push(error.message));
    await page.goto(root);
    const nav = page.getByRole("navigation", { name: "Principal" });
    const menu = page.getByRole("button", { name: "Menú" });
    if (width < 768) await menu.click();
    await nav.getByRole("link", { name: "Experiencia" }).press("Enter");
    await expect(page.locator("#experiencia")).toBeFocused();
    await expect(page).toHaveURL(`${root}#experiencia`);
    await expect(page.getByRole("heading", { name: "The New York Times" })).toBeInViewport();
    const header = page.locator("header");
    await expect(header).toHaveCSS("position", "sticky");
    await expect.poll(async () => (await header.boundingBox())!.y).toBe(0);
    expect((await page.locator("#experience-heading").boundingBox())!.y)
      .toBeGreaterThanOrEqual((await header.boundingBox())!.height);
    expect((await page.locator("#experiencia").boundingBox())!.height)
      .toBeGreaterThanOrEqual(900 - (await header.boundingBox())!.height);
    expect((await page.locator("#contacto").boundingBox())!.y).toBeGreaterThanOrEqual(899);
    await expect(page.getByText("Manager, Email and Web Solutions")).toBeVisible();
    await expect(page.locator("#experiencia dd")).toHaveCount(3);
    await expect(page.locator("#experiencia")).toHaveCSS("background-color", "rgb(245, 246, 247)");
    if (width < 768) {
      await expect(menu).toHaveAttribute("aria-expanded", "false");
      await menu.click();
    }
    await nav.getByRole("link", { name: "Contacto" }).press("Enter");
    const footer = page.getByRole("contentinfo", { name: "¿Conversamos?" });
    await expect(footer).toBeFocused();
    await expect(page).toHaveURL(`${root}#contacto`);
    await expect(page.getByRole("heading", { name: "¿Conversamos?" })).toBeInViewport();
    expect((await header.boundingBox())!.y).toBe(0);
    expect((await page.locator("#contact-heading").boundingBox())!.y)
      .toBeGreaterThanOrEqual((await header.boundingBox())!.height);
    await expect(footer).toHaveCSS("background-color", "rgb(31, 35, 41)");
    const headingFits = await page.locator("#contact-heading").evaluate(el => {
      const range = document.createRange();
      range.selectNodeContents(el);
      return range.getBoundingClientRect().right <= el.getBoundingClientRect().right + 1;
    });
    expect(headingFits).toBe(true);
    expect(await footer.evaluate(el => el.closest("main"))).toBeNull();
    const email = footer.getByRole("link", { name: "me@juliovela.com", exact: true });
    await page.keyboard.press("Tab");
    await expect(email).toBeFocused();
    await expect(email).toHaveAttribute("href", "mailto:me@juliovela.com");
    await expect(email).toHaveCSS("outline-color", "rgb(255, 255, 255)");
    expect((await email.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    for (const selector of ["#experience-heading", "#working-method-heading", "#contact-heading", "#contacto a[href^='mailto:']", "#contacto a[href$='/privacidad']"]) {
      const box = await page.locator(selector).boundingBox();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(width);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(page.getByText("BORRADOR LOCAL · BLOQUES 1 Y 2")).toHaveCount(0);
    await page.getByRole("link", { name: "Julio Vela — Inicio" }).click();
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await expect(page.getByTestId("glass-slabs")).not.toHaveAttribute("data-phase", "entry");
    expect(failures).toEqual([]);
  });
}

for (const viewport of [{ width: 1920, height: 1080 }, { width: 320, height: 568 }, { width: 844, height: 390 }]) {
  test(`experience fills the screen without clipping at ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto(`${root}#experiencia`);
    await page.evaluate(() => document.fonts.ready);
    await page.locator("#experiencia").evaluate(el => el.scrollIntoView());
    const header = (await page.locator("header").boundingBox())!;
    const section = (await page.locator("#experiencia").boundingBox())!;
    const content = (await page.locator("#experiencia > div").boundingBox())!;
    expect(section.height).toBeGreaterThanOrEqual(viewport.height - header.height);
    expect(section.y).toBeCloseTo(header.height, 0);
    expect(content.y).toBeGreaterThanOrEqual(section.y);
    expect(content.y + content.height).toBeLessThanOrEqual(section.y + section.height + 1);
    expect(content.y - section.y).toBeCloseTo(section.y + section.height - content.y - content.height, 0);
    expect((await page.locator("#contacto").boundingBox())!.y).toBeGreaterThanOrEqual(viewport.height - 1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (viewport.height < 600) expect(section.height).toBeGreaterThan(viewport.height - header.height);
    await page.locator("#working-method-heading").scrollIntoViewIfNeeded();
    await expect(page.locator("#working-method-heading")).toBeInViewport();
    await expect(page.locator("#portfolio-navigation a[href='#experiencia']")).toHaveAttribute("aria-current", "location");
  });
}

test("profile and contact remain accessible without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 568 } });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:19100${root}`);
  await page.getByRole("navigation").getByRole("link", { name: "Experiencia" }).click();
  await expect(page.getByRole("heading", { name: "The New York Times" })).toBeInViewport();
  expect((await page.locator("#experience-heading").boundingBox())!.y)
    .toBeGreaterThanOrEqual((await page.locator("header").boundingBox())!.height);
  await page.getByRole("navigation").getByRole("link", { name: "Contacto" }).click();
  await expect(page.getByRole("link", { name: "me@juliovela.com" })).toBeInViewport();
  await expect(page.locator("form")).toHaveCount(0);
  await context.close();
});
