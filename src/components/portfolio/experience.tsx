import React from "react";
import shared from "./portfolio.module.css";
import styles from "./profile.module.css";
import { portfolioCopy } from "@/lib/portfolio-copy";
import type { PortfolioLocale } from "@/lib/portfolio-locale";

export default function PortfolioExperience({ locale = "es" }: { locale?: PortfolioLocale }) {
  const copy = portfolioCopy[locale];
  return (
    <section id="experiencia" tabIndex={-1} aria-labelledby="experience-heading" className={styles.experience}>
      <div className={`${shared.container} ${styles.experienceInner}`}>
        <p className={styles.label}>{copy.experienceLabel}</p>
        <div className={styles.experienceGrid}>
          <div>
            <h2 id="experience-heading" className={styles.experienceHeading}>The New York Times</h2>
            <p className={styles.role}>Manager, Email and Web Solutions</p>
            <p className={styles.tenure}>{copy.tenure}</p>
          </div>
          <dl className={styles.contributions}>
            {copy.contributions.map(([title, text]) => <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>)}
          </dl>
        </div>
        <section aria-labelledby="working-method-heading" className={styles.method}>
          <div>
            <p className={styles.label}>{copy.methodLabel}</p>
            <h2 id="working-method-heading" className={styles.methodHeading}>{copy.methodTitle}</h2>
          </div>
          <p className={styles.methodCopy}>{copy.methodCopy}</p>
        </section>
      </div>
    </section>
  );
}
