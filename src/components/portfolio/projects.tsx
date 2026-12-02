import React from "react";
import { getPortfolioProjects } from "@/lib/portfolio-projects";
import { portfolioCopy } from "@/lib/portfolio-copy";
import type { PortfolioLocale, PortfolioSurface } from "@/lib/portfolio-locale";
import ProjectIdentity from "./project-identity";
import { ProjectLink, ProjectReturnFocus } from "./project-navigation";
import shared from "./portfolio.module.css";
import styles from "./projects.module.css";

export default function PortfolioProjects({ locale = "es", surface = "draft" }: { locale?: PortfolioLocale; surface?: PortfolioSurface }) {
  const copy = portfolioCopy[locale];
  return <section id="proyectos" tabIndex={-1} aria-labelledby="projects-heading" className={`${shared.container} ${styles.projects}`}>
    <ProjectReturnFocus locale={locale} surface={surface} />
    <div className={styles.intro}>
      <p className={styles.label}>{copy.projectsLabel}</p>
      <div className={styles.introGrid}>
        <h2 id="projects-heading">{copy.projectsTitle}</h2>
        <p>{copy.projectsIntro}</p>
      </div>
    </div>
    {getPortfolioProjects(locale).map(project => <ProjectLink key={project.id} id={project.id} locale={locale} surface={surface}
      label={`${project.name}: ${project.title}`} className={styles.card}>
      <ProjectIdentity project={project} />
      <div className={styles.summary}>
        <p className={styles.label}>{project.area}</p>
        <div className={styles.titleRow}>
          <h3>{project.name}</h3>
          <svg aria-hidden="true" focusable="false" className={styles.arrow} viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14m-7-7 7 7-7 7" />
          </svg>
        </div>
        <p className={styles.subtitle}>{project.title}</p>
        <p className={styles.status}>{project.status}</p>
      </div>
    </ProjectLink>)}
  </section>;
}
