import type { Metadata } from "next";
import type { PortfolioLocale } from "./portfolio-locale";
import { portfolioRoot, portfolioHome, portfolioCase, portfolioPrivacy } from "./portfolio-locale";
import { findPortfolioProject, type PortfolioProject } from "./portfolio-projects";
import { indexableRobots, noIndexRobots, siteMetadata } from "./seo";
import { portfolioPrivacyCopy } from "./portfolio-privacy";

// Draft summaries of existing copy, not new claims or publication approval.
export const portfolioSeoCopy = {
  es: {
    title: "Julio Vela | Ingeniería web, productos digitales e IA",
    description: "Ingeniería web, liderazgo técnico y automatización. Experiencia en The New York Times y proyectos digitales: ItsEnjoyable, SPOOL Mix, Geo Agro y Flyve.",
    projects: {
      itsenjoyable: "Desarrollo técnico de una web responsive en español e inglés, con servicios, proyectos y un formulario con recepción de mensajes verificada.",
      "spool-mix": "Definición de producto, desarrollo y validación de una experiencia musical, con pruebas de reproducción y preferencias en iPhone.",
      "geo-agro": "Definición de producto y prioridades técnicas de un prototipo para gestionar parcelas, límites geográficos y observaciones. Validación integral pendiente.",
      flyve: "Coordinación técnica y preparación de lanzamiento de una app para corredores, con pruebas de mensajería en iPhone, perfiles y exploración de eventos.",
    },
  },
  en: {
    title: "Julio Vela | Web Engineering, Digital Products and AI",
    description: "Web engineering, technical leadership and automation. Experience at The New York Times and digital projects: ItsEnjoyable, SPOOL Mix, Geo Agro and Flyve.",
    projects: {
      itsenjoyable: "Technical development of a responsive website in Spanish and English, with services, projects and a form with verified message delivery.",
      "spool-mix": "Product definition, development and validation of a music experience, with playback and preference testing on iPhone.",
      "geo-agro": "Product definition and technical priorities for a parcel management prototype with geographic boundaries and observations. Full validation remains pending.",
      flyve: "Technical coordination and launch preparation for a running app, with iPhone messaging tests, profiles and event discovery.",
    },
  },
} as const;

export function portfolioSeoContent(locale: PortfolioLocale, projectId?: string) {
  const copy = portfolioSeoCopy[locale];
  if (projectId === "privacy") {
    const privacy = portfolioPrivacyCopy[locale];
    return { title: `${privacy.title} | Julio Vela`, description: privacy.introduction, heading: privacy.title };
  }
  if (projectId === undefined) return { title: copy.title, description: copy.description, heading: "Julio Vela" };
  const project = findPortfolioProject(projectId, locale);
  if (!project) return null;
  return {
    title: `${project.name} | Julio Vela`,
    description: copy.projects[project.id as PortfolioProject["id"]],
    heading: project.name,
  };
}

export function portfolioPublicPath(locale: PortfolioLocale, projectId?: string) {
  return projectId === "privacy" ? portfolioPrivacy(locale, "public") : projectId ? portfolioCase(projectId, locale, "public") : portfolioHome(locale, "public");
}

export function publicPortfolioRobots(environment = process.env.VERCEL_ENV, vercel = process.env.VERCEL) {
  return vercel === "1" && environment === "production" ? indexableRobots : noIndexRobots;
}

export function createPortfolioPublicMetadata(locale: PortfolioLocale, projectId?: string): Metadata {
  const content = portfolioSeoContent(locale, projectId);
  if (!content) return { title: { absolute: "Julio Vela" }, robots: noIndexRobots, openGraph: null, twitter: null };
  const absolute = (path: string) => new URL(path, siteMetadata.baseUrl).toString();
  const path = portfolioPublicPath(locale, projectId);
  const image = { url: absolute(`/social/${locale}/${projectId ?? "home"}`), width: 1200, height: 630, alt: content.title };
  return {
    metadataBase: new URL(siteMetadata.baseUrl),
    title: { absolute: content.title }, description: content.description,
    applicationName: "Julio Vela", publisher: "Julio Vela", robots: publicPortfolioRobots(),
    alternates: {
      canonical: absolute(path),
      languages: { es: absolute(portfolioPublicPath("es", projectId)), en: absolute(portfolioPublicPath("en", projectId)), "x-default": absolute(portfolioPublicPath("es", projectId)) },
    },
    openGraph: { title: content.title, description: content.description, siteName: "Julio Vela", locale: locale === "es" ? "es_ES" : "en_US", alternateLocale: locale === "es" ? "en_US" : "es_ES", type: "website", url: absolute(path), images: [image] },
    twitter: { card: "summary_large_image", title: content.title, description: content.description, images: [image] },
  };
}

export function createPortfolioDraftMetadata(locale: PortfolioLocale, projectId?: string): Metadata {
  const content = portfolioSeoContent(locale, projectId);
  if (!content) return { title: { absolute: "Julio Vela" }, robots: noIndexRobots, openGraph: null, twitter: null };
  const image = {
    url: `${portfolioRoot}/social/${locale}/${projectId ?? "home"}`,
    width: 1200,
    height: 630,
    alt: content.title,
  };
  return {
    // Local-only origin: never advertise nonexistent production draft assets.
    metadataBase: new URL("http://127.0.0.1:19100"),
    title: { absolute: content.title },
    description: content.description,
    applicationName: "Julio Vela",
    publisher: "Julio Vela",
    robots: noIndexRobots,
    // Draft URLs stay isolated from the separately approved public route mapping.
    alternates: null,
    openGraph: {
      title: content.title,
      description: content.description,
      siteName: "Julio Vela",
      locale: locale === "es" ? "es_ES" : "en_US",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: content.title, description: content.description, images: [image] },
  };
}
