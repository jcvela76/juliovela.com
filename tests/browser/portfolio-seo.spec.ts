import { expect, test } from "@playwright/test";
import { portfolioCase, portfolioHome } from "../../src/lib/portfolio-locale";
import { portfolioProjects } from "../../src/lib/portfolio-projects";
import { portfolioSeoContent } from "../../src/lib/portfolio-seo";

test.skip(Boolean(process.env.PLAYWRIGHT_BASE_URL), "Unpublished local metadata only.");

for (const locale of ["es", "en"] as const) {
  test(`${locale}: server-rendered metadata and social images for all five pages`, async ({ browser, request }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    for (const id of [undefined, ...portfolioProjects.map(project => project.id)]) {
      const content = portfolioSeoContent(locale, id)!;
      await page.goto(id ? portfolioCase(id, locale) : portfolioHome(locale));
      await expect(page).toHaveTitle(content.title);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", content.description);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex.*nofollow/);
      await expect(page.locator('link[rel="canonical"], link[hreflang], meta[property="og:url"]')).toHaveCount(0);
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", content.title);
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", content.description);
      await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute("content", content.description);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      const imageUrl = await page.locator('meta[property="og:image"]').getAttribute("content");
      expect(imageUrl).toBe(`http://127.0.0.1:19100/drafts-preview/portfolio/social/${locale}/${id ?? "home"}`);
      const image = await request.get(imageUrl!);
      expect(image.status()).toBe(200);
      expect(image.headers()["content-type"]).toContain("image/png");
      expect(image.headers()["x-robots-tag"]).toContain("noindex");
      const png = await image.body();
      expect(png.readUInt32BE(16)).toBe(1200);
      expect(png.readUInt32BE(20)).toBe(630);
    }
    await context.close();
  });
}

test("invalid social cards fail closed and public home has its own metadata", async ({ page, request }) => {
  for (const path of ["fr/home", "en/unknown"]) {
    expect((await request.get(`/drafts-preview/portfolio/social/${path}`)).status()).toBe(404);
  }
  await page.goto("/");
  await expect(page).toHaveTitle("Julio Vela | Ingeniería web, productos digitales e IA");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://juliovela.com");
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("drafts-preview");
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /drafts-preview");
});
