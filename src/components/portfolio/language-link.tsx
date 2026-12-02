import React from "react";
import Link from "next/link";
import { alternateLocale, portfolioCase, portfolioHome, portfolioPrivacy, type PortfolioLocale, type PortfolioSurface } from "@/lib/portfolio-locale";
import styles from "./portfolio.module.css";

export default function PortfolioLanguageLink({ locale, projectId, hash = "#inicio", page = "home", surface = "draft" }: {
  locale: PortfolioLocale; projectId?: string; hash?: string; page?: "home" | "privacy"; surface?: PortfolioSurface;
}) {
  const target = alternateLocale(locale);
  const href = page === "privacy" ? portfolioPrivacy(target, surface) : projectId ? portfolioCase(projectId, target, surface) : `${portfolioHome(target, surface)}${hash}`;
  return <Link href={href} hrefLang={target} lang={target} prefetch={false}
    aria-label={target === "en" ? "View in English" : "Ver en español"} className={styles.languageLink}>
    {target.toUpperCase()}
  </Link>;
}
