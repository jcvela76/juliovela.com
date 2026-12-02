import { expect, test } from "@playwright/test";

const root = "/drafts-preview/portfolio";
test.skip(Boolean(process.env.PLAYWRIGHT_BASE_URL), "Local-only portfolio draft.");

for (const viewport of [{ width: 390, height: 844 }, { width: 320, height: 568 }, { width: 767, height: 390 }]) {
  test(`fullscreen mobile menu isolates focus without shifting content at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto(root);
    await expect(page.getByTestId("glass-slabs")).toHaveAttribute("data-phase", "scroll");
    await page.locator("#experiencia").evaluate(el => el.scrollIntoView());
    const y = await page.evaluate(() => scrollY);
    const heading = await page.locator("#experience-heading").boundingBox();
    const header = await page.locator("header").boundingBox();
    const trigger = page.getByRole("button", { name: "Menú", exact: true });
    expect(await trigger.innerText()).toBe("");
    await expect(trigger.locator("svg line")).toHaveCount(3);
    await trigger.press("Enter");
    const dialog = page.getByRole("dialog", { name: "Navegación" });
    const close = dialog.getByRole("button", { name: "Cerrar menú" });
    await expect(close).toBeFocused();
    expect(await dialog.boundingBox()).toEqual({ x: 0, y: 0, ...viewport });
    expect(await page.locator("#experience-heading").boundingBox()).toEqual(heading);
    expect(await page.locator("header").boundingBox()).toEqual(header);
    await expect(page.locator("html")).toHaveCSS("overflow", "hidden");
    await page.mouse.wheel(0, 600);
    expect(await page.evaluate(() => scrollY)).toBe(y);
    await page.keyboard.press("Tab");
    await expect(dialog.getByRole("link", { name: "Proyectos", exact: true })).toBeFocused();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(dialog.getByRole("link", { name: "Contacto", exact: true })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(dialog.getByRole("link", { name: "Julio Vela — Inicio" })).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(dialog.getByRole("link", { name: "Contacto", exact: true })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toBeFocused();
    expect(await page.evaluate(() => scrollY)).toBe(y);
    await trigger.click();
    await close.click();
    await expect(trigger).toBeFocused();
    await trigger.click();
    await dialog.getByRole("link", { name: "Proyectos", exact: true }).click();
    await expect(page.locator("#proyectos")).toBeFocused();
    await expect(dialog).not.toBeVisible();
    await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");
    await trigger.click();
    await page.setViewportSize({ width: 820, height: 1180 });
    await expect(dialog).not.toBeVisible();
    await expect(page.locator("#portfolio-navigation a").first()).toBeFocused();
    await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");
  });
}

for (const width of [390, 820, 1440]) {
  test(`keyboard return home focuses the brand, not the page at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${root}#experiencia`);
    const brand = page.getByRole("link", { name: "Julio Vela — Inicio" });
    for (let repeat = 0; repeat < 2; repeat++) {
      await brand.press("Enter");
      await expect(brand).toBeFocused();
      await expect(page.locator("#inicio")).not.toBeFocused();
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
      await expect(brand).toHaveCSS("outline-style", "solid");
      await expect(brand).toHaveCSS("outline-width", "2px");
    }
    if (width < 768) {
      await page.getByRole("button", { name: "Menú", exact: true }).click();
      await page.getByRole("dialog").getByRole("link", { name: "Julio Vela — Inicio" }).press("Enter");
      await expect(page.getByRole("dialog")).not.toBeVisible();
      await expect(brand).toBeFocused();
    }
  });
}
