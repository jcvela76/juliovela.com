import React from "react";
import GlassSlabs from "./glass-slabs";
import { portfolioCopy } from "@/lib/portfolio-copy";
import { portfolioLabels, type PortfolioLocale } from "@/lib/portfolio-locale";
import styles from "./portfolio.module.css";

export default function PortfolioHero({ locale = "es" }: { locale?: PortfolioLocale }) {
  const copy = portfolioCopy[locale];
  return (
    <section aria-labelledby="portfolio-heading" className={styles.hero}>
      <div className={`${styles.container} ${styles.heroContainer}`}>
        <div className={styles.copyRow}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>JULIO VELA</p>
            <h1 id="portfolio-heading">{copy.hero}</h1>
            <p className={styles.introduction}>
              {copy.introductionBefore}<strong>The New York Times</strong>{copy.introductionAfter}
            </p>
          </div>
        </div>
        <div className={styles.projectLinkRow}>
          <a href="#proyectos" className={styles.projectLink}><span className={styles.projectLinkLabel}>{portfolioLabels[locale].projects}</span> <span aria-hidden="true">↓</span></a>
        </div>
        <div className={styles.art}>
          <noscript><style>{`.${styles.slabs} g[data-layer]{transform:none!important}`}</style></noscript>
          <GlassSlabs />
        </div>
      </div>
    </section>
  );
}
