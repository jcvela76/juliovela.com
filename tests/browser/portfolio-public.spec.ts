import { expect, test } from "@playwright/test";
import { portfolioHome, portfolioCase, portfolioPrivacy, alternateLocale } from "../../src/lib/portfolio-locale";
import { portfolioProjects } from "../../src/lib/portfolio-projects";
import { portfolioPublicPath, portfolioSeoContent } from "../../src/lib/portfolio-seo";

test.skip(Boolean(process.env.PLAYWRIGHT_BASE_URL), "Local migration candidate; no external deployment testing authorized.");

// Next normalizes the domain root without a trailing slash in rendered metadata.
const publicMetadataUrl = (path: string) => `https://juliovela.com${path === "/" ? "" : path}`;

for (const locale of ["es", "en"] as const) {
  test(`${locale}: public metadata and share assets render without JavaScript`, async ({ browser, request }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    for (const id of [undefined, ...portfolioProjects.map(project => project.id), "privacy"]) {
      const path = portfolioPublicPath(locale, id);
      const response = await page.goto(`http://127.0.0.1:19100${path}`);
      expect(response!.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page).toHaveTitle(portfolioSeoContent(locale, id)!.title);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", publicMetadataUrl(path));
      for (const language of ["es", "en"] as const) {
        await expect(page.locator(`link[hreflang="${language}"]`)).toHaveAttribute("href", publicMetadataUrl(portfolioPublicPath(language, id)));
      }
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", publicMetadataUrl(path));
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", `https://juliovela.com/social/${locale}/${id ?? "home"}`);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(page.locator('a[href*="drafts-preview"]')).toHaveCount(0);
      const image = await request.get(`/social/${locale}/${id ?? "home"}`);
      expect(image.status()).toBe(200);
      const png = await image.body();
      expect(png.readUInt32BE(16)).toBe(1200); expect(png.readUInt32BE(20)).toBe(630);
    }
    await context.close();
  });

  for (const width of [1440, 820, 390]) {
    test(`${locale}: public navigation, language roots, cases and privacy at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(portfolioHome(locale, "public"));
      for (const project of portfolioProjects) {
        const card = page.locator(`#card-${project.id}`);
        await card.press("Enter");
        await expect(page).toHaveURL(portfolioCase(project.id, locale, "public"));
        await expect(page.locator("#case-heading")).toBeFocused();
        await page.getByRole("link", { name: locale === "es" ? "View in English" : "Ver en español" }).click();
        await expect(page).toHaveURL(portfolioCase(project.id, alternateLocale(locale), "public"));
        await expect(page.locator("html")).toHaveAttribute("lang", alternateLocale(locale));
        await expect(page.locator("#case-heading")).toBeFocused();
        await page.getByRole("link", { name: locale === "es" ? "Ver en español" : "View in English" }).click();
        await page.getByRole("link", { name: locale === "es" ? "Todos los proyectos" : "All projects", exact: true }).click();
        await expect(card).toBeFocused();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      }
      if (width < 768) await page.getByRole("button", { name: locale === "es" ? "Menú" : "Menu", exact: true }).click();
      await page.getByRole("navigation", { name: locale === "es" ? "Principal" : "Main" }).getByRole("link", { name: locale === "es" ? "Experiencia" : "Experience", exact: true }).click();
      await expect(page.locator("#experiencia")).toBeFocused();
      await page.locator("header").getByRole("link", { name: locale === "es" ? "View in English" : "Ver en español" }).click();
      await expect(page).toHaveURL(`${portfolioHome(alternateLocale(locale), "public")}#experiencia`);
      await expect(page.locator("#experiencia")).toBeFocused();
      await page.locator("header").getByRole("link", { name: locale === "es" ? "Ver en español" : "View in English" }).click();
      await page.getByRole("contentinfo").getByRole("link", { name: locale === "es" ? "Privacidad" : "Privacy" }).click();
      await expect(page).toHaveURL(portfolioPrivacy(locale, "public"));
      await expect(page.locator("#privacy-heading")).toBeFocused();
      await expect(page.getByText(/Borrador local|Local draft/)).toHaveCount(0);
      await page.getByRole("link", { name: locale === "es" ? "Volver a contacto" : "Back to contact" }).first().click();
      await expect(page.locator("#contacto")).toBeFocused();
    });
  }
}

test("preserves old routes and validates unknown cases and new icon assets", async ({ request }) => {
  for (const path of ["/opengraph-image", "/blog/choosing-the-right-ai-tool/opengraph-image"]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("image/png");
  }
  for (const path of ["/blog", "/es/blog", "/blog/choosing-the-right-ai-tool", "/es/blog/como-elegir-la-herramienta-ia-adecuada", "/privacy", "/disclosures", "/drafts-preview/portfolio"]) expect((await request.get(path)).status()).toBe(200);
  for (const path of ["/proyectos/unknown", "/en/projects/unknown", "/social/fr/home", "/social/en/unknown"]) expect((await request.get(path)).status()).toBe(404);
  const icon = await request.get("/icon.svg");
  expect(icon.status()).toBe(200); expect(await icon.text()).toContain("#F2CCD1");
  const apple = await request.get("/apple-icon");
  expect(apple.status()).toBe(200); expect(apple.headers()["content-type"]).toContain("image/png");
  const png = await apple.body(); expect(png.readUInt32BE(16)).toBe(180); expect(png.readUInt32BE(20)).toBe(180);
});
