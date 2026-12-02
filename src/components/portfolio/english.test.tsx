import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import EnglishHome, { metadata } from "@/app/(drafts)/drafts-preview/portfolio/en/page";
import EnglishCase, { generateMetadata } from "@/app/(drafts)/drafts-preview/portfolio/en/projects/[slug]/page";
import { getPortfolioProjects, portfolioProjects } from "@/lib/portfolio-projects";
import { portfolioCase, portfolioHome } from "@/lib/portfolio-locale";
import { portfolioCopy } from "@/lib/portfolio-copy";

vi.mock("next/navigation", () => ({ notFound: () => { throw new Error("404"); } }));
beforeEach(() => {
  vi.stubEnv("VERCEL", undefined); vi.stubEnv("VERCEL_ENV", undefined);
  HTMLDialogElement.prototype.showModal = function () { this.setAttribute("open", ""); };
  HTMLDialogElement.prototype.close = function () { this.removeAttribute("open"); };
  vi.stubGlobal("matchMedia", vi.fn((query: string) => ({ matches: query.includes("reduced-motion"), addEventListener: vi.fn(), removeEventListener: vi.fn() })));
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

describe("English portfolio draft", () => {
  it("renders all translated home sections, qualified NYT claims and accessible navigation", () => {
    const { container } = render(EnglishHome());
    expect(container.querySelector("#inicio")).toHaveAttribute("lang", "en");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(portfolioCopy.en.hero);
    expect(screen.getByText("At NYT since 2016")).toBeInTheDocument();
    expect(screen.getByText("Manager, Email and Web Solutions")).toBeInTheDocument();
    for (const [title, text] of portfolioCopy.en.contributions) {
      expect(screen.getByText(title)).toBeInTheDocument(); expect(screen.getByText(text)).toBeInTheDocument();
    }
    expect(screen.getByText(portfolioCopy.en.methodCopy)).toBeInTheDocument();
    expect(screen.getByRole("contentinfo", { name: "Let’s talk." })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "me@juliovela.com" })).toHaveAttribute("href", "mailto:me@juliovela.com");
    expect(screen.getByRole("link", { name: "Ver en español" })).toHaveAttribute("href", `${portfolioHome()}#inicio`);
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));
    expect(screen.getByRole("dialog", { name: "Navigation" })).toHaveAttribute("lang", "en");
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveFocus();
    fireEvent.click(screen.getByRole("button", { name: "Close menu" }));
    expect(screen.getByRole("button", { name: "Menu" })).toHaveFocus();
    expect(metadata.robots).toMatchObject({ index: false });
  });

  it.each(getPortfolioProjects("en"))("renders complete English $name with the same identity and reciprocal language link", project => {
    const { container } = render(EnglishCase({ params: { slug: project.id } }));
    const original = portfolioProjects.find(p => p.id === project.id)!;
    expect(project.name).toBe(original.name); expect(project.color).toBe(original.color);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(project.title);
    expect(screen.getByText(project.contribution)).toBeInTheDocument();
    expect(screen.getByText(project.progress)).toBeInTheDocument();
    expect(screen.getByText(project.status)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "My contribution" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "What works today" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "All projects" })).toHaveAttribute("href", `${portfolioHome("en")}#card-${project.id}`);
    expect(screen.getByRole("link", { name: "Ver en español" })).toHaveAttribute("href", portfolioCase(project.id));
    expect(container.querySelector("div[lang]")).toHaveAttribute("lang", "en");
    expect(generateMetadata({ params: { slug: project.id } }).robots).toMatchObject({ index: false });
  });

  it("keeps provisional project states explicit and the four identities in order", () => {
    const projects = getPortfolioProjects("en");
    expect(projects.map(p => p.id)).toEqual(portfolioProjects.map(p => p.id));
    expect(projects[0].status).toBe("Live · evolving");
    expect(projects[1].status).toContain("In development");
    expect(projects[2].status).toContain("synthetic data");
    expect(projects[2].progress).toContain("end-to-end validation is not yet complete");
    expect(projects[3].status).toContain("preparing for launch");
  });

  it("uses the five accepted editorial revisions without changing the Spanish titles", () => {
    const projects = getPortfolioProjects("en");
    expect(projects[1].title).toBe("Fine-tuning the listening experience without interruptions");
    expect(projects[1].progress).toContain("In parallel, a Mac prototype lets us test whether preferences persist and remain isolated.");
    expect(projects[2].progress).toContain("end-to-end validation is not yet complete.");
    expect(projects[3].title).toBe("Connecting runners, with attention to detail");
    expect(projects[3].progress).toBe("iPhone tests have confirmed that messages can be received and opened while preserving the draft and reading position. The app also includes profiles and event discovery with meeting points.");
    expect(portfolioProjects[1].title).toBe("Afinar la escucha sin interrumpirla");
    expect(portfolioProjects[3].title).toBe("Conectar corredores, cuidar los detalles");
  });

  it("rejects unknown cases and deployed environments in English too", () => {
    expect(() => EnglishCase({ params: { slug: "unknown" } })).toThrow("404");
    for (const env of ["preview", "production", "development"]) {
      vi.stubEnv("VERCEL_ENV", env);
      expect(() => EnglishHome()).toThrow("404");
      expect(() => EnglishCase({ params: { slug: "flyve" } })).toThrow("404");
    }
  });
});
