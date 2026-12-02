import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import PortfolioHeader from "./header";
import PortfolioHero from "./hero";

beforeEach(() => {
  HTMLDialogElement.prototype.showModal = function () { this.setAttribute("open", ""); };
  HTMLDialogElement.prototype.close = function () { this.removeAttribute("open"); };
  vi.stubGlobal("matchMedia", vi.fn((query: string) => ({
    matches: query.includes("reduced-motion"), media: query,
    addEventListener: vi.fn(), removeEventListener: vi.fn(),
  })));
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("portfolio header and hero", () => {
  it("retains the original symbol geometry and approved opaque pastel strokes", () => {
    const { container } = render(<PortfolioHeader />);
    expect(screen.getByRole("link", { name: "Julio Vela — Inicio" })).toHaveAttribute("href", "#inicio");
    expect(screen.queryByText("TECH SOLUTIONS")).not.toBeInTheDocument();
    expect(Array.from(container.querySelectorAll("header svg path")).map(path => path.getAttribute("fill")))
      .toEqual(["#F2CCD1", "#E8A1A9", "#DB6E7B"]);
    expect(container.querySelector("svg")).toHaveAttribute("viewBox", "0 0 30.331 30.5776");
  });
  it("toggles the menu and returns focus on Escape", () => {
    render(<PortfolioHeader />);
    fireEvent.click(screen.getByRole("button", { name: "Menú" }));
    const close = screen.getByRole("button", { name: "Cerrar menú" });
    expect(close).toHaveFocus();
    expect(document.documentElement.style.overflow).toBe("hidden");
    fireEvent(screen.getByRole("dialog"), new Event("cancel", { bubbles: true, cancelable: true }));
    expect(screen.getByRole("button", { name: "Menú" })).toHaveFocus();
    expect(screen.getByRole("button", { name: "Menú" })).toHaveAttribute("aria-expanded", "false");
    expect(document.documentElement.style.overflow).toBe("");
  });
  it("renders the approved Spanish copy and one decorative SVG", () => {
    const { container } = render(<PortfolioHero />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Productos digitales, tecnología de marketing e IA aplicada.");
    expect(screen.getByText("The New York Times", { exact: true }).tagName).toBe("STRONG");
    expect(screen.getByRole("link", { name: "Proyectos" })).toHaveAttribute("href", "#proyectos");
    const svg = screen.getByTestId("glass-slabs");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute("data-phase", "static");
    expect(container.querySelectorAll("svg")).toHaveLength(1);
    expect(container.querySelectorAll("polygon")).toHaveLength(9);
    expect(Array.from(container.querySelectorAll("[data-layer]")).every(g => (g as SVGElement).style.transform === "translateY(0px)")).toBe(true);
  });
  it("uses unique gradient references when more than one specimen is rendered", () => {
    const { container } = render(<><PortfolioHero /><PortfolioHero /></>);
    const ids = Array.from(container.querySelectorAll("linearGradient")).map(g => g.id);
    expect(new Set(ids).size).toBe(6);
    for (const face of container.querySelectorAll('[data-face="top"]')) {
      expect(ids).toContain(face.getAttribute("fill")?.slice(5, -1));
    }
  });
});
