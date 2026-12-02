import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PortfolioBrand from "@/components/portfolio/brand";
import ProjectIdentity from "@/components/portfolio/project-identity";
import { CaseHeadingFocus } from "@/components/portfolio/project-navigation";
import shared from "@/components/portfolio/portfolio.module.css";
import styles from "@/components/portfolio/projects.module.css";
import { findPortfolioProject } from "@/lib/portfolio-projects";
import { portfolioHome, portfolioLabels, type PortfolioLocale, type PortfolioSurface } from "@/lib/portfolio-locale";
import PortfolioLanguageLink from "./language-link";
import { isPortfolioPreviewAllowed } from "@/lib/portfolio-preview";
import { createPortfolioDraftMetadata } from "@/lib/portfolio-seo";

export function portfolioCaseMetadata(slug: string, locale: PortfolioLocale): Metadata {
  return createPortfolioDraftMetadata(locale, slug);
}

export default function PortfolioCasePage({ slug, locale, surface = "draft" }: { slug: string; locale: PortfolioLocale; surface?: PortfolioSurface }) {
  if (surface === "draft" && !isPortfolioPreviewAllowed()) notFound();
  const project = findPortfolioProject(slug, locale);
  if (!project) notFound();
  const labels = portfolioLabels[locale];
  const returnHref = `${portfolioHome(locale, surface)}#card-${project.id}`;
  return <div className={`${shared.draft} ${styles.caseSurface}`} lang={locale}>
    <a href="#contenido" className={shared.skip}>{labels.skip}</a>
    <header className={shared.header}>
      <div className={`${shared.container} ${shared.headerRow}`}>
        <PortfolioBrand locale={locale} href={`${portfolioHome(locale, surface)}#inicio`} />
        <div className={shared.headerActions}>
          <Link href={returnHref} className={`${styles.returnLink} ${styles.headerReturn}`}>{labels.projects}</Link>
          <PortfolioLanguageLink locale={locale} projectId={project.id} surface={surface} />
        </div>
      </div>
    </header>
    <main id="contenido" tabIndex={-1}>
      <CaseHeadingFocus id={project.id} locale={locale} surface={surface} />
      <article className={`${shared.container} ${styles.case}`}>
        <p className={styles.label}>{project.area}</p>
        <div className={styles.caseGrid}>
          <aside><ProjectIdentity project={project} /><p className={styles.caseStatus}>{project.status}</p></aside>
          <div>
            <p className={styles.caseName}>{project.name}</p>
            <h1 id="case-heading" tabIndex={-1}>{project.title}</h1>
            <section><h2>{labels.contribution}</h2><p>{project.contribution}</p></section>
            <section><h2>{labels.progress}</h2><p>{project.progress}</p></section>
            <Link href={returnHref} className={styles.returnLink}>{labels.allProjects}</Link>
          </div>
        </div>
      </article>
    </main>
  </div>;
}
