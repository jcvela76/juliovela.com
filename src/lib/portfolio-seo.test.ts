import { describe, expect, it } from "vitest";
import { createPortfolioDraftMetadata, portfolioSeoContent } from "./portfolio-seo";
import { portfolioProjects } from "./portfolio-projects";
import { isPortfolioPreviewAllowed } from "./portfolio-preview";
import sitemap from "@/app/sitemap";

describe("portfolio draft SEO", () => {
  for (const locale of ["es", "en"] as const) {
    const ids = [undefined, ...portfolioProjects.map(project => project.id)];
    it(`${locale} has five unique, localized summaries without publication signals`, () => {
      const titles = new Set();
      const descriptions = new Set();
      for (const id of ids) {
        const content = portfolioSeoContent(locale, id)!;
        const metadata = createPortfolioDraftMetadata(locale, id);
        expect(metadata.title).toEqual({ absolute: content.title });
        expect(content.title).not.toContain("Tech Solutions");
        expect(content.description.length).toBeGreaterThan(80);
        expect(content.description.length).toBeLessThanOrEqual(170);
        expect(metadata.robots).toMatchObject({ index: false, follow: false });
        expect(metadata.alternates).toBeNull();
        expect(metadata.openGraph).not.toHaveProperty("url");
        expect(metadata.metadataBase?.origin).toBe("http://127.0.0.1:19100");
        expect(metadata.openGraph).toMatchObject({ title: content.title, description: content.description, siteName: "Julio Vela", locale: locale === "es" ? "es_ES" : "en_US" });
        expect(metadata.twitter).toMatchObject({ title: content.title, description: content.description, card: "summary_large_image" });
        titles.add(content.title);
        descriptions.add(content.description);
      }
      expect(titles.size).toBe(5);
      expect(descriptions.size).toBe(5);
    });
  }

  it("does not fabricate metadata for unknown cases", () => {
    expect(portfolioSeoContent("es", "unknown")).toBeNull();
    expect(createPortfolioDraftMetadata("en", "unknown")).toMatchObject({ robots: { index: false }, openGraph: null, twitter: null });
  });

  it("keeps draft routes out of the sitemap and unavailable on Vercel", () => {
    expect(sitemap().some(entry => entry.url.includes("drafts-preview"))).toBe(false);
    for (const environment of ["production", "preview", "staging", "development"]) {
      expect(isPortfolioPreviewAllowed("1", environment)).toBe(false);
    }
  });
});
