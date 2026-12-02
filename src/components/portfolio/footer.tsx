import React from "react";
import Link from "next/link";
import shared from "./portfolio.module.css";
import styles from "./profile.module.css";
import { portfolioCopy } from "@/lib/portfolio-copy";
import { portfolioPrivacy, type PortfolioLocale, type PortfolioSurface } from "@/lib/portfolio-locale";

export default function PortfolioFooter({ locale = "es", surface = "draft" }: { locale?: PortfolioLocale; surface?: PortfolioSurface }) {
  const copy = portfolioCopy[locale];
  return (
    <footer id="contacto" tabIndex={-1} aria-labelledby="contact-heading" className={styles.footer}>
      <div className={`${shared.container} ${styles.footerInner}`}>
        <div className={styles.contactGrid}>
          <h2 id="contact-heading" className={styles.contactHeading}>{copy.contactTitle}</h2>
          <div>
            <p className={styles.contactCopy}>{copy.contactCopy}</p>
            <a href="mailto:me@juliovela.com" className={styles.contactLink}>
              <span className={styles.contactLinkLabel}>me@juliovela.com</span> <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className={styles.signature}>
          <span>JULIO VELA</span>
          <Link href={portfolioPrivacy(locale, surface)} className={styles.privacyLink} prefetch={false}>
            {locale === "es" ? "Privacidad" : "Privacy"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
