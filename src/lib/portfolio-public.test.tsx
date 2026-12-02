import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createPortfolioPublicMetadata, portfolioPublicPath, portfolioSeoContent, publicPortfolioRobots } from "./portfolio-seo";
import { portfolioProjects } from "./portfolio-projects";
import { portfolioCase, portfolioHome, portfolioPrivacy } from "./portfolio-locale";
import { isPortfolioPreviewAllowed } from "./portfolio-preview";
import SpanishLayout from "@/app/(spanish)/layout";
import EnglishLayout from "@/app/(english)/layout";
import PortfolioHomePage from "@/components/portfolio/home-page";
import PortfolioCasePage from "@/components/portfolio/case-page";
import sitemap from "@/app/sitemap";

vi.mock("next/navigation", () => ({ notFound: () => { throw new Error("404"); } }));
afterEach(() => vi.unstubAllEnvs());

describe("public portfolio migration", () => {
  it("defines separate public and draft destinations", () => {
    expect(portfolioHome("es", "public")).toBe("/");
    expect(portfolioHome("en", "public")).toBe("/en");
    expect(portfolioCase("flyve", "es", "public")).toBe("/proyectos/flyve");
    expect(portfolioCase("flyve", "en", "public")).toBe("/en/projects/flyve");
    expect(portfolioPrivacy("es", "public")).toBe("/privacidad");
    expect(portfolioPrivacy("en", "public")).toBe("/privacy");
    expect(portfolioHome()).toBe("/drafts-preview/portfolio");
  });

  it("renders the root language before JavaScript without request headers", () => {
    vi.stubEnv("VERCEL", undefined);
    expect(renderToStaticMarkup(<SpanishLayout><main>Hola</main></SpanishLayout>)).toContain('<html lang="es">');
    expect(renderToStaticMarkup(<EnglishLayout><main>Hello</main></EnglishLayout>)).toContain('<html lang="en">');
  });

  it.each([undefined, "preview", "development", "staging", "production"])("indexes only actual Vercel production: %s", environment => {
    expect(publicPortfolioRobots(environment, "1")).toMatchObject({ index: environment === "production" });
    expect(publicPortfolioRobots(environment, "")).toMatchObject({ index: false });
    expect(isPortfolioPreviewAllowed("1", environment)).toBe(false);
  });

  for (const locale of ["es", "en"] as const) {
    it(`${locale} has canonical, reciprocal alternate and public images for every page`, () => {
      vi.stubEnv("VERCEL", "1"); vi.stubEnv("VERCEL_ENV", "production");
      for (const id of [undefined, ...portfolioProjects.map(project => project.id), "privacy"]) {
        const metadata = createPortfolioPublicMetadata(locale, id);
        const url = (language: "es" | "en") => `https://juliovela.com${portfolioPublicPath(language, id)}`;
        expect(metadata.alternates).toEqual({ canonical: url(locale), languages: { es: url("es"), en: url("en"), "x-default": url("es") } });
        expect(metadata.title).toEqual({ absolute: portfolioSeoContent(locale, id)!.title });
        expect(metadata.robots).toMatchObject({ index: true, follow: true });
        expect(JSON.stringify(metadata)).not.toMatch(/drafts-preview|127\.0\.0\.1|local draft|borrador local/);
        expect(metadata.openGraph).toMatchObject({ url: url(locale), images: [{ url: `https://juliovela.com/social/${locale}/${id ?? "home"}`, width: 1200, height: 630 }] });
      }
    });
  }

  it("keeps local draft guards while public wrappers work on Vercel", () => {
    vi.stubEnv("VERCEL", "1"); vi.stubEnv("VERCEL_ENV", "preview");
    expect(() => PortfolioHomePage({ locale: "es" })).toThrow("404");
    expect(() => PortfolioCasePage({ locale: "en", slug: "flyve" })).toThrow("404");
    expect(() => PortfolioHomePage({ locale: "es", surface: "public" })).not.toThrow();
    expect(() => PortfolioCasePage({ locale: "en", slug: "flyve", surface: "public" })).not.toThrow();
    expect(() => PortfolioCasePage({ locale: "en", slug: "unknown", surface: "public" })).toThrow("404");
  });

  it("includes all new public paths and preserves published blog/legal URLs without duplicates", () => {
    const urls = sitemap().map(entry => entry.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const locale of ["es", "en"] as const) {
      for (const id of [undefined, ...portfolioProjects.map(project => project.id), "privacy"]) expect(urls).toContain(`https://juliovela.com${portfolioPublicPath(locale, id)}`);
    }
    for (const path of ["/blog", "/es/blog", "/disclosures", "/blog/choosing-the-right-ai-tool", "/es/blog/como-elegir-la-herramienta-ia-adecuada"]) expect(urls).toContain(`https://juliovela.com${path}`);
    expect(urls.some(url => /drafts-preview|\/social\//.test(url))).toBe(false);
  });
});
