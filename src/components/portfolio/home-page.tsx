import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PortfolioHeader from "@/components/portfolio/header";
import PortfolioHero from "@/components/portfolio/hero";
import PortfolioProjects from "@/components/portfolio/projects";
import PortfolioExperience from "@/components/portfolio/experience";
import PortfolioFooter from "@/components/portfolio/footer";
import styles from "@/components/portfolio/portfolio.module.css";
import { isPortfolioPreviewAllowed } from "@/lib/portfolio-preview";
import { createPortfolioDraftMetadata } from "@/lib/portfolio-seo";
import { portfolioLabels, type PortfolioLocale, type PortfolioSurface } from "@/lib/portfolio-locale";

export function portfolioHomeMetadata(locale: PortfolioLocale): Metadata {
  return createPortfolioDraftMetadata(locale);
}

export default function PortfolioHomePage({ locale, surface = "draft" }: { locale: PortfolioLocale; surface?: PortfolioSurface }) {
  if (surface === "draft" && !isPortfolioPreviewAllowed()) notFound();

  return (
    <div className={styles.draft} lang={locale} id="inicio" tabIndex={-1}>
      <a href="#contenido" className={styles.skip}>{portfolioLabels[locale].skip}</a>
      <PortfolioHeader locale={locale} surface={surface} />
      <main id="contenido" tabIndex={-1}>
        <PortfolioHero locale={locale} />
        <div style={{ background: "white" }}><PortfolioProjects locale={locale} surface={surface} /></div>
        <PortfolioExperience locale={locale} />
      </main>
      <PortfolioFooter locale={locale} surface={surface} />
    </div>
  );
}
