"use client";

import { useEffect } from "react";
import type { PortfolioLocale } from "@/lib/portfolio-locale";

export default function PrivacyHeadingFocus({ locale }: { locale: PortfolioLocale }) {
  useEffect(() => {
    document.getElementById("privacy-heading")?.focus({ preventScroll: true });
  }, [locale]);
  return null;
}
