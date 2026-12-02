import React from "react";
import Link from "next/link";
import { portfolioLabels, type PortfolioLocale } from "@/lib/portfolio-locale";
import styles from "./portfolio.module.css";

// Original Raw Code paths from Make v13. This variant does not replace the public-site brand.
export default function PortfolioBrand({ href = "#inicio", locale = "es" }: { href?: string; locale?: PortfolioLocale }) {
  const BrandLink = href.startsWith("#") ? "a" : Link;
  return (
    <BrandLink href={href} aria-label={portfolioLabels[locale].home} className={styles.brand}>
      <span className={styles.brandLine}>
        <svg width="30.331" height="30.5776" viewBox="0 0 30.331 30.5776" fill="none" aria-hidden="true" focusable="false">
          <path d="M1.8839 15.2499L19.8206 2.69051L17.9367 0L0 12.5594L1.8839 15.2499Z" fill="#F2CCD1" />
          <path d="M7.13913 22.9137L25.0758 10.3543L23.1918 7.66382L5.25523 20.2232L7.13913 22.9137Z" fill="#E8A1A9" />
          <path d="M12.3944 30.5776L30.331 18.0182L28.447 15.3276L10.5104 27.8871L12.3944 30.5776Z" fill="#DB6E7B" />
        </svg>
        <span className={styles.wordmark}>JULIO VELA</span>
      </span>
    </BrandLink>
  );
}
