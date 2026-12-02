export type PortfolioLocale = "es" | "en";
export type PortfolioSurface = "draft" | "public";
export const portfolioRoot = "/drafts-preview/portfolio";
export const portfolioHome = (locale: PortfolioLocale = "es", surface: PortfolioSurface = "draft") => surface === "public" ? (locale === "en" ? "/en" : "/") : locale === "en" ? `${portfolioRoot}/en` : portfolioRoot;
export const portfolioCase = (id: string, locale: PortfolioLocale = "es", surface: PortfolioSurface = "draft") => `${portfolioHome(locale, surface).replace(/\/$/, "")}/${locale === "en" ? "projects" : "proyectos"}/${id}`;
export const portfolioPrivacy = (locale: PortfolioLocale = "es", surface: PortfolioSurface = "draft") => surface === "public" ? (locale === "en" ? "/privacy" : "/privacidad") : `${portfolioHome(locale)}/${locale === "en" ? "privacy" : "privacidad"}`;
export const alternateLocale = (locale: PortfolioLocale): PortfolioLocale => locale === "es" ? "en" : "es";

// Small navigation dictionary; long-form copy stays in server-rendered components.
export const portfolioLabels = {
  es: { home: "Julio Vela — Inicio", menu: "Menú", close: "Cerrar menú", navigation: "Navegación", main: "Principal", projects: "Proyectos", experience: "Experiencia", contact: "Contacto", skip: "Saltar al contenido", contribution: "Mi aporte", progress: "Lo que ya funciona", allProjects: "Todos los proyectos", draft: "borrador local", project: "Proyecto" },
  en: { home: "Julio Vela — Home", menu: "Menu", close: "Close menu", navigation: "Navigation", main: "Main", projects: "Projects", experience: "Experience", contact: "Contact", skip: "Skip to content", contribution: "My contribution", progress: "What works today", allProjects: "All projects", draft: "local draft", project: "Project" },
} as const;
