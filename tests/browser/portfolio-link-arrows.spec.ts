import { expect, test } from "@playwright/test";

test.skip(Boolean(process.env.PLAYWRIGHT_BASE_URL), "Local-only portfolio draft.");

for (const width of [1440, 390]) {
  test(`link labels stay underlined without decorating arrows at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/drafts-preview/portfolio");
    const hero = page.locator("main a[href='#proyectos']");
    const email = page.getByRole("link", { name: "me@juliovela.com", exact: true });

    for (const [link, gap] of [[hero, "16px"], [email, "12px"]] as const) {
      const label = link.locator("span:not([aria-hidden])");
      const arrow = link.locator("span[aria-hidden='true']");
      await expect(link).toHaveCSS("text-decoration-line", "none");
      await expect(label).toHaveCSS("text-decoration-line", "underline");
      await expect(label).toHaveCSS("text-underline-offset", "6px");
      await expect(label).toHaveCSS("text-decoration-skip-ink", "auto");
      await expect(arrow).toHaveCSS("text-decoration-line", "none");
      await expect(link).toHaveCSS("gap", gap);
      expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      await link.focus();
      await expect(link).toBeFocused();
      await expect(link).toHaveCSS("outline-style", "solid");
      await expect(link).toHaveCSS("outline-width", "2px");
    }

    await expect(email.locator("span:not([aria-hidden])")).toHaveCSS("text-decoration-thickness", "1px");
    await expect(email).toHaveAttribute("href", "mailto:me@juliovela.com");
    await expect(hero.locator("span:not([aria-hidden])")).toHaveCSS("text-decoration-color", "rgb(154, 160, 166)");
    await hero.hover();
    await expect(hero.locator("span:not([aria-hidden])")).toHaveCSS("text-decoration-color", "rgb(31, 35, 41)");
    await expect(hero.locator("span[aria-hidden='true']")).toHaveCSS("text-decoration-line", "none");
    await hero.press("Enter");
    await expect(page.locator("#proyectos")).toBeFocused();
    await expect(page.locator("#card-spool-mix h3")).toHaveCSS("text-decoration-line", "underline");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}
