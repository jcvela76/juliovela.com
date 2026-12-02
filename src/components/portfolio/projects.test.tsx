import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import PortfolioProjects from "./projects";
import PortfolioCasePage, { generateMetadata } from "@/app/(drafts)/drafts-preview/portfolio/proyectos/[slug]/page";
import { findPortfolioProject, portfolioProjects, portfolioRoot } from "@/lib/portfolio-projects";

vi.mock("next/navigation", () => ({ notFound: () => { throw new Error("404"); } }));
afterEach(() => { cleanup(); vi.unstubAllEnvs(); });

describe("approved portfolio cases", () => {
  it("offers exactly four case links with original identities and no extra buttons", () => {
    const { container } = render(<PortfolioProjects />);
    expect(screen.getAllByRole("link")).toHaveLength(4);
    expect(screen.queryByRole("button")).toBeNull();
    for (const project of portfolioProjects) {
      expect(screen.getByRole("link", { name: `${project.name}: ${project.title}` }))
        .toHaveAttribute("href", `${portfolioRoot}/proyectos/${project.id}`);
      expect(container.querySelector(`[data-project-identity="${project.id}"]`))
        .toHaveStyle({ backgroundColor: project.color });
    }
    expect(container.querySelectorAll("img")).toHaveLength(4);
    expect(screen.getByText("Agro AI")).toBeInTheDocument();
  });
  it.each(portfolioProjects)("retains complete approved copy and return links for $name", project => {
    vi.stubEnv("VERCEL", undefined); vi.stubEnv("VERCEL_ENV", undefined);
    render(PortfolioCasePage({ params: { slug: project.id } }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(project.title);
    expect(screen.getByText(project.contribution)).toBeInTheDocument();
    expect(screen.getByText(project.progress)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Todos los proyectos" })).toHaveAttribute("href", `${portfolioRoot}#card-${project.id}`);
    expect(generateMetadata({ params: { slug: project.id } }).robots).toMatchObject({ index: false });
  });
  it("rejects unknown slugs and Vercel environments", () => {
    vi.stubEnv("VERCEL", undefined); vi.stubEnv("VERCEL_ENV", undefined);
    expect(findPortfolioProject("email-vision-lab")).toBeUndefined();
    expect(() => PortfolioCasePage({ params: { slug: "unknown" } })).toThrow("404");
    for (const environment of ["preview", "production", "development"]) {
      vi.stubEnv("VERCEL_ENV", environment);
      expect(() => PortfolioCasePage({ params: { slug: "flyve" } })).toThrow("404");
    }
  });
});
