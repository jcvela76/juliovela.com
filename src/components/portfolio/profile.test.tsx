import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import PortfolioExperience from "./experience";
import PortfolioFooter from "./footer";

afterEach(cleanup);

describe("approved portfolio profile", () => {
  it("retains the approved NYT role, dates and three contributions", () => {
    const { container } = render(<PortfolioExperience />);
    expect(screen.getByRole("heading", { name: "The New York Times", level: 2 })).toBeInTheDocument();
    expect(screen.getByText("Manager, Email and Web Solutions")).toBeInTheDocument();
    expect(screen.getByText("En NYT desde 2016")).toBeInTheDocument();
    expect(container.querySelectorAll("dt")).toHaveLength(3);
    expect(Array.from(container.querySelectorAll("dd")).map(el => el.textContent)).toEqual([
      "Entre 2020 y 2024 dirigí y acompañé a tres ingenieros, combinando desarrollo y coordinación entre equipos.",
      "Lideré la transición de Magnolia CMS a React y Go, y desarrollé componentes y herramientas reutilizables.",
      "Desde 2025, me enfoco en herramientas internas para QA de email y seguimiento de campañas con flujos asistidos por IA.",
    ]);
    expect(screen.getByRole("region", { name: "The New York Times" })).toHaveAttribute("tabindex", "-1");
  });

  it("includes the existing working-method closure without placeholder copy", () => {
    const { container } = render(<PortfolioExperience />);
    expect(screen.getByRole("heading", { name: "Criterio técnico. Curiosidad práctica." })).toBeInTheDocument();
    expect(screen.getByText("Entender el problema, construir una solución manejable y comprobar qué funciona. Documentar decisiones y usar la IA como herramienta, con revisión y criterio humano.")).toBeInTheDocument();
    expect(container).not.toHaveTextContent("marcador");
  });

  it("provides the original email destination in a semantic footer, without a form", () => {
    const { container } = render(<PortfolioFooter />);
    expect(screen.getByRole("contentinfo", { name: "¿Conversamos?" })).toHaveAttribute("id", "contacto");
    expect(screen.getByRole("contentinfo")).toHaveAttribute("tabindex", "-1");
    expect(screen.getByRole("link", { name: "me@juliovela.com" })).toHaveAttribute("href", "mailto:me@juliovela.com");
    expect(screen.getAllByRole("link")).toHaveLength(2);
    expect(screen.getByRole("link", { name: "Privacidad" })).toHaveAttribute("href", "/drafts-preview/portfolio/privacidad");
    expect(screen.getByText("JULIO VELA")).toBeInTheDocument();
    expect(container.querySelector("form")).toBeNull();
  });
});
