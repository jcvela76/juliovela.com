import { expect, test, type Page } from "@playwright/test";

const root = "/drafts-preview/portfolio";
test.skip(Boolean(process.env.PLAYWRIGHT_BASE_URL), "Local-only portfolio draft.");

async function underlines(page: Page) {
  const nav = await page.getByRole("dialog").isVisible() ? page.getByRole("dialog").getByRole("navigation") : page.locator("#portfolio-navigation");
  return nav.locator("a").evaluateAll(links => links.map(link =>
    new DOMMatrix(getComputedStyle(link, "::after").transform).m11));
}

for (const width of [1440, 800, 390, 320]) {
  test(`compact brand and section-aware navigation at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${root}#inicio`);
    const header = page.locator("header");
    const brand = page.getByRole("link", { name: "Julio Vela — Inicio" });
    let nav = page.locator("#portfolio-navigation");
    const menu = page.getByRole("button", { name: "Menú" });
    await expect(header).not.toContainText("TECH SOLUTIONS");
    const icon = await brand.locator("svg").boundingBox();
    const name = await brand.getByText("JULIO VELA", { exact: true }).boundingBox();
    expect(Math.abs(icon!.y + icon!.height / 2 - name!.y - name!.height / 2)).toBeLessThan(1);
    expect(name!.x).toBeGreaterThan(icon!.x + icon!.width);
    expect((await header.boundingBox())!.height).toBe(68);
    const rightControl = await (width < 768 ? menu : nav).boundingBox();
    expect(rightControl!.x).toBeGreaterThan((await brand.boundingBox())!.x + (await brand.boundingBox())!.width);

    // Manual scroll changes the current section without changing the URL/hash.
    for (const id of ["proyectos", "experiencia", "contacto", "experiencia", "proyectos"]) {
      await page.locator(`#${id}`).evaluate(el => el.scrollIntoView());
      await expect(nav.locator(`a[href="#${id}"]`)).toHaveAttribute("aria-current", "location");
      await expect(nav.locator("a[aria-current]")).toHaveCount(1);
      expect((await header.boundingBox())!.y).toBe(0);
      await expect(page).toHaveURL(`${root}#inicio`);
    }
    if (width < 768) { await menu.click(); nav = page.getByRole("dialog").getByRole("navigation"); }
    const projects = nav.getByRole("link", { name: "Proyectos", exact: true });
    const experience = nav.getByRole("link", { name: "Experiencia", exact: true });
    // Focus takes precedence over the active underline, without changing aria-current.
    await projects.evaluate(el => (el as HTMLElement).focus({ preventScroll: true }));
    const beforeTab = await page.evaluate(() => scrollY);
    await page.keyboard.press("Tab");
    await expect(experience).toBeFocused();
    expect(await page.evaluate(() => scrollY)).toBe(beforeTab);
    await expect(projects).toHaveAttribute("aria-current", "location");
    await expect.poll(() => underlines(page)).toEqual([0, 1, 0]);
    expect(await experience.evaluate(el => getComputedStyle(el, "::after").transitionDuration)).toBe("0s");
    await page.keyboard.press("Tab");
    await expect.poll(() => underlines(page)).toEqual([0, 0, 1]);
    await page.keyboard.press("Enter");
    await expect(page.locator("#contacto")).toBeFocused();
    await expect(page.locator('#portfolio-navigation a[href="#contacto"]')).toHaveAttribute("aria-current", "location");
    if (width < 768) await expect(menu).toHaveAttribute("aria-expanded", "false");
    await brand.click();
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await expect(page.locator("#portfolio-navigation a[aria-current]")).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test("pointer underline returns to active section and respects reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${root}#experiencia`);
  const nav = page.getByRole("navigation", { name: "Principal" });
  await expect(nav.locator('a[href="#experiencia"]')).toHaveAttribute("aria-current", "location");
  await expect.poll(() => underlines(page)).toEqual([0, 1, 0]);
  const contactBox = (await nav.getByRole("link", { name: "Contacto", exact: true }).boundingBox())!;
  // Move the real pointer: locator.hover() can scroll sticky elements' flow boxes into view.
  await page.mouse.move(contactBox.x + contactBox.width / 2, contactBox.y + contactBox.height / 2);
  await expect.poll(() => underlines(page)).toEqual([0, 0, 1]);
  await page.mouse.move(16, 300);
  await expect.poll(() => underlines(page)).toEqual([0, 1, 0]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const projectsBox = (await nav.getByRole("link", { name: "Proyectos", exact: true }).boundingBox())!;
  await page.mouse.move(projectsBox.x + projectsBox.width / 2, projectsBox.y + projectsBox.height / 2);
  await expect.poll(() => underlines(page)).toEqual([1, 0, 0]);
  expect(await nav.locator("a").first().evaluate(el => getComputedStyle(el, "::after").transitionDuration)).toBe("0s");
});
