import { expect, test } from "@playwright/test";

test.skip(Boolean(process.env.PLAYWRIGHT_BASE_URL), "Local Analytics guard is tested only on the local built app.");

for (const path of ["/", "/blog", "/drafts-preview/portfolio"]) {
  test(`local ${path} does not load Analytics`, async ({ page }) => {
    const analyticsRequests: string[] = [];
    const failedResources: string[] = [];
    page.on("request", request => {
      const url = new URL(request.url());
      if (url.pathname.startsWith("/_vercel/insights/") || url.hostname === "va.vercel-scripts.com") {
        analyticsRequests.push(url.pathname);
      }
    });
    page.on("response", response => {
      if (response.status() >= 400) failedResources.push(`${response.status()} ${new URL(response.url()).pathname}`);
    });
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    // Allow hydration and the SDK's post-mount effects to settle before checking absence.
    await page.waitForLoadState("networkidle");
    expect(failedResources).toEqual([]);
    expect(analyticsRequests).toEqual([]);
    await expect(page.locator('script[src*="/_vercel/insights/"], script[src*="va.vercel-scripts.com"]')).toHaveCount(0);
  });
}
