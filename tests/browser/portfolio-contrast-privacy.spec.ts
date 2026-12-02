import { expect, test, type Locator } from "@playwright/test";
import { alternateLocale, portfolioHome, portfolioPrivacy } from "../../src/lib/portfolio-locale";
import { portfolioPrivacyCopy } from "../../src/lib/portfolio-privacy";

test.skip(Boolean(process.env.PLAYWRIGHT_BASE_URL), "Unpublished local portfolio only.");

async function contrast(locator: Locator) {
  return locator.evaluate(element => {
    const luminance = (color: string) => {
      const values = color.match(/[\d.]+/g)!.slice(0, 3).map(Number).map(v => v / 255)
        .map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
      return values[0] * .2126 + values[1] * .7152 + values[2] * .0722;
    };
    let ancestor: Element | null = element;
    let background = "rgb(255, 255, 255)";
    while (ancestor) {
      const color = getComputedStyle(ancestor).backgroundColor;
      if (color !== "rgba(0, 0, 0, 0)" && color !== "transparent") { background = color; break; }
      ancestor = ancestor.parentElement;
    }
    const values = [luminance(getComputedStyle(element).color), luminance(background)].sort((a, b) => b - a);
    return (values[0] + .05) / (values[1] + .05);
  });
}

for (const locale of ["es", "en"] as const) {
  for (const width of [1440, 820, 390, 320]) {
    test(`${locale}: contrast, privacy and return at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      const copy = portfolioPrivacyCopy[locale];
      const trackingRequests: string[] = [];
      page.on("request", request => {
        if (/_vercel\/insights|google-analytics|googletagmanager/.test(request.url())) trackingRequests.push(new URL(request.url()).pathname);
      });
      await page.goto(portfolioHome(locale));
      for (const label of [page.locator("main > section p").first(), page.locator("#experiencia > div > p"), page.locator('section[aria-labelledby="working-method-heading"] p').first()]) {
        await expect(label).toHaveCSS("color", "rgb(217, 27, 44)");
        expect(await contrast(label)).toBeGreaterThanOrEqual(4.5);
      }
      expect(await page.locator("header svg path").evaluateAll(paths => paths.map(path => path.getAttribute("fill"))))
        .toEqual(["#F2CCD1", "#E8A1A9", "#DB6E7B"]);
      await expect(page.locator("header")).toHaveCSS("border-bottom-color", "rgb(219, 110, 123)");
      if (width >= 768) {
        const nav = page.locator("#portfolio-navigation a").first();
        await nav.hover();
        expect(await contrast(nav)).toBeGreaterThanOrEqual(4.5);
        await expect(nav).toHaveCSS("color", "rgb(217, 27, 44)");
        await page.mouse.move(0, 0);
        await page.keyboard.press("Tab");
        await nav.focus();
        expect(await contrast(nav)).toBeGreaterThanOrEqual(4.5);
        await expect(nav).toHaveCSS("color", "rgb(217, 27, 44)");
      }
      const privacy = page.getByRole("contentinfo").getByRole("link", { name: copy.title });
      await privacy.scrollIntoViewIfNeeded();
      await privacy.focus();
      expect((await privacy.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      expect(await contrast(privacy)).toBeGreaterThanOrEqual(4.5);
      await expect(privacy).toHaveCSS("outline-color", "rgb(255, 255, 255)");
      await privacy.press("Enter");
      await expect(page).toHaveURL(portfolioPrivacy(locale));
      await expect(page.locator("#privacy-heading")).toBeFocused();
      await expect(page.locator("#privacy-heading")).toBeInViewport();
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      await expect(page.getByText(copy.draft)).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await page.getByRole("link", { name: locale === "es" ? "View in English" : "Ver en español" }).click();
      await expect(page).toHaveURL(portfolioPrivacy(alternateLocale(locale)));
      await expect(page.locator("#privacy-heading")).toBeFocused();
      await page.getByRole("link", { name: locale === "es" ? "Ver en español" : "View in English" }).click();
      await page.getByRole("link", { name: copy.backLabel }).first().press("Enter");
      await expect(page).toHaveURL(`${portfolioHome(locale)}#contacto`);
      await expect(page.locator("#contacto")).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(page.getByRole("contentinfo").getByRole("link", { name: "me@juliovela.com" })).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(privacy).toBeFocused();
      expect(trackingRequests).toEqual([]);
    });
  }
}

test("privacy navigation works without JavaScript and public privacy keeps its URL", async ({ browser, request }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 568 } });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:19100${portfolioHome("es")}`);
  await page.getByRole("contentinfo").getByRole("link", { name: "Privacidad" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Privacidad" })).toBeVisible();
  await page.getByRole("link", { name: "View in English" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Privacy" })).toBeVisible();
  await page.getByRole("link", { name: "Back to contact" }).first().click();
  await expect(page).toHaveURL(`${portfolioHome("en")}#contacto`);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const policy = await request.get("/privacy");
  expect(policy.status()).toBe(200);
  expect(await policy.text()).toContain("What you share by email");
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("drafts-preview");
  await context.close();
});
