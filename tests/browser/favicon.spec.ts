import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

test.skip(Boolean(process.env.PLAYWRIGHT_BASE_URL), "Local favicon correction; no deployment testing authorized.");

const svg = readFileSync("src/app/icon.svg");
const revision = createHash("sha256").update(svg).digest("hex").slice(0, 12);
const faviconUrl = `/icon.svg?v=${revision}`;

async function expectVersionedIcon(page: Page) {
  await expect(page.locator('link[rel="icon"]')).toHaveCount(1);
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", faviconUrl);
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute("type", "image/svg+xml");
  await expect(page.locator('link[rel="shortcut icon"]')).toHaveAttribute("href", faviconUrl);
  await expect(page.locator('link[rel*="icon"][href="/icon.svg"]')).toHaveCount(0);
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute("href", "/apple-icon");
}

for (const locale of ["es", "en"] as const) {
  const home = locale === "es" ? "/" : "/en";
  const cases = locale === "es" ? "/proyectos/" : "/en/projects/";
  const privacy = locale === "es" ? "/privacidad" : "/privacy";
  test(`${locale}: server-rendered pages declare only the versioned favicon`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await context.newPage();
    try {
      for (const path of [home, ...["itsenjoyable", "spool-mix", "geo-agro", "flyve"].map(id => cases + id), privacy, locale === "es" ? "/es/blog" : "/blog"]) {
        expect((await page.goto(path))!.status()).toBe(200);
        await expectVersionedIcon(page);
      }
    } finally {
      await context.close();
    }
  });

  test(`${locale}: reload and language navigation retain the versioned favicon`, async ({ page }) => {
    await page.goto(home);
    await expectVersionedIcon(page);
    await page.reload();
    await expectVersionedIcon(page);
    await page.locator("header").getByRole("link", { name: locale === "es" ? "View in English" : "Ver en español" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", locale === "es" ? "en" : "es");
    await expectVersionedIcon(page);
  });
}

test("the versioned URL serves the unchanged approved SVG and preserves the legacy URL", async ({ request }) => {
  expect(faviconUrl).not.toBe("/icon.svg");
  for (const path of [faviconUrl, "/icon.svg"]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("image/svg+xml");
    expect(await response.body()).toEqual(svg);
  }
});
