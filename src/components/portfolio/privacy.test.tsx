import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import PortfolioPrivacyPage, { portfolioPrivacyMetadata } from "./privacy-page";
import PortfolioFooter from "./footer";
import { alternateLocale, portfolioHome, portfolioPrivacy } from "@/lib/portfolio-locale";
import { portfolioPrivacyCopy } from "@/lib/portfolio-privacy";

vi.mock("next/navigation", () => ({ notFound: () => { throw new Error("404"); } }));
beforeEach(() => { vi.stubEnv("VERCEL", undefined); vi.stubEnv("VERCEL_ENV", undefined); });
afterEach(() => { cleanup(); vi.unstubAllEnvs(); });

describe("localized draft privacy", () => {
  for (const locale of ["es", "en"] as const) {
    it(`${locale} exposes privacy in the footer`, () => {
      render(<PortfolioFooter locale={locale} />);
      expect(screen.getByRole("link", { name: portfolioPrivacyCopy[locale].title })).toHaveAttribute("href", portfolioPrivacy(locale));
    });

    it(`${locale} renders the draft notice, reciprocal language link and return`, () => {
      const copy = portfolioPrivacyCopy[locale];
      const { container } = render(<PortfolioPrivacyPage locale={locale} />);
      expect(container.firstChild).toHaveAttribute("lang", locale);
      expect(screen.getByRole("heading", { level: 1, name: copy.title })).toHaveFocus();
      expect(screen.getByText(copy.draft)).toBeInTheDocument();
      for (const section of copy.sections) {
        expect(screen.getByRole("heading", { level: 2, name: section.title })).toBeInTheDocument();
        for (const paragraph of section.paragraphs) expect(screen.getByText(paragraph)).toBeInTheDocument();
      }
      expect(screen.getByRole("link", { name: locale === "es" ? "View in English" : "Ver en español" })).toHaveAttribute("href", portfolioPrivacy(alternateLocale(locale)));
      for (const link of screen.getAllByRole("link", { name: copy.backLabel })) {
        expect(link).toHaveAttribute("href", `${portfolioHome(locale)}#contacto`);
      }
      expect(container.querySelector("form")).toBeNull();
      expect(portfolioPrivacyMetadata(locale)).toMatchObject({ title: { absolute: `${copy.title} | Julio Vela` }, robots: { index: false, follow: false }, alternates: null });
    });
  }

  it.each(["production", "preview", "development", "staging"])("blocks %s deployments in both languages", environment => {
    vi.stubEnv("VERCEL", "1"); vi.stubEnv("VERCEL_ENV", environment);
    expect(() => PortfolioPrivacyPage({ locale: "es" })).toThrow("404");
    expect(() => PortfolioPrivacyPage({ locale: "en" })).toThrow("404");
  });
});
