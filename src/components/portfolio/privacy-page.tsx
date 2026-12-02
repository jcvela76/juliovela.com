import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PortfolioBrand from "./brand";
import PortfolioLanguageLink from "./language-link";
import PrivacyHeadingFocus from "./privacy-heading-focus";
import { portfolioHome, portfolioLabels, type PortfolioLocale, type PortfolioSurface } from "@/lib/portfolio-locale";
import { getPortfolioPrivacyCopy, portfolioPrivacyCopy } from "@/lib/portfolio-privacy";
import { isPortfolioPreviewAllowed } from "@/lib/portfolio-preview";
import { noIndexRobots } from "@/lib/seo";
import shared from "./portfolio.module.css";
import styles from "./privacy.module.css";

export function portfolioPrivacyMetadata(locale: PortfolioLocale): Metadata {
  const copy = portfolioPrivacyCopy[locale];
  return { title: { absolute: `${copy.title} | Julio Vela` }, description: copy.introduction, robots: noIndexRobots, alternates: null, openGraph: null, twitter: null };
}

export default function PortfolioPrivacyPage({ locale, surface = "draft" }: { locale: PortfolioLocale; surface?: PortfolioSurface }) {
  if (surface === "draft" && !isPortfolioPreviewAllowed()) notFound();
  const copy = getPortfolioPrivacyCopy(locale, surface);
  const returnHref = `${portfolioHome(locale, surface)}#contacto`;
  return <div className={shared.draft} lang={locale}>
    <a href="#contenido" className={shared.skip}>{portfolioLabels[locale].skip}</a>
    <header className={shared.header}>
      <div className={`${shared.container} ${shared.headerRow}`}>
        <PortfolioBrand locale={locale} href={`${portfolioHome(locale, surface)}#inicio`} />
        <div className={shared.headerActions}>
          <Link href={returnHref} aria-label={copy.backLabel} className={styles.returnLink}>{copy.back}</Link>
          <PortfolioLanguageLink locale={locale} page="privacy" surface={surface} />
        </div>
      </div>
    </header>
    <main id="contenido" tabIndex={-1} className={`${shared.container} ${styles.content}`}>
      <PrivacyHeadingFocus locale={locale} />
      {surface === "draft" ? <p className={styles.draftLabel}>{copy.draft}</p> : null}
      <h1 id="privacy-heading" tabIndex={-1}>{copy.title}</h1>
      <p>{copy.introduction}</p>
      {copy.sections.map(section => <section key={section.title}>
        <h2>{section.title}</h2>
        {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </section>)}
      <p>{copy.contact} <a href="mailto:me@juliovela.com">me@juliovela.com</a>.</p>
      <Link href={returnHref} className={styles.returnLink}>{copy.backLabel}</Link>
    </main>
  </div>;
}
