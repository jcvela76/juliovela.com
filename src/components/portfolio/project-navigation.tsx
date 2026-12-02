"use client";

import React, { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { portfolioCase, type PortfolioLocale, type PortfolioSurface } from "@/lib/portfolio-locale";

// In-memory interaction state only; never reads/writes browser storage or server request state.
let origin: { id: string; y: number; locale: PortfolioLocale; surface: PortfolioSurface } | null = null;

export function ProjectLink({ id, label, className, children, locale = "es", surface = "draft" }: {
  id: string; label: string; className: string; children: ReactNode; locale?: PortfolioLocale; surface?: PortfolioSurface;
}) {
  return <Link id={`card-${id}`} href={portfolioCase(id, locale, surface)} aria-label={label}
    className={className} prefetch={false} onClick={event => {
      if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) origin = { id, y: window.scrollY, locale, surface };
    }}>{children}</Link>;
}

export function ProjectReturnFocus({ locale = "es", surface = "draft" }: { locale?: PortfolioLocale; surface?: PortfolioSurface }) {
  useEffect(() => {
    const saved = origin?.locale === locale && origin.surface === surface ? origin : null;
    const hash = window.location.hash;
    const isProjectsDestination = hash.startsWith("#card-") || !hash || hash === "#proyectos";
    // The browser can restore an older card hash. The last opened case owns the return target.
    const target = isProjectsDestination && saved ? `card-${saved.id}`
      : hash.startsWith("#card-") ? hash.slice(1) : null;
    if (!target) return;
    let second = 0;
    const restore = () => {
      const element = document.getElementById(target);
      if (!element) return;
      // Do not let the second restoration frame override a visitor who already
      // moved to another control (including rapid Tab/Enter after returning).
      const active = document.activeElement;
      if (active instanceof HTMLElement && active !== element && active.matches("a, button, input, select, textarea, [role='button']")) return;
      if (saved && target === `card-${saved.id}`) window.scrollTo(0, saved.y);
      else element.scrollIntoView();
      element.focus({ preventScroll: true });
    };
    const frame = requestAnimationFrame(() => { restore(); second = requestAnimationFrame(restore); });
    return () => { cancelAnimationFrame(frame); cancelAnimationFrame(second); };
  }, [locale, surface]);
  return null;
}

export function CaseHeadingFocus({ id, locale = "es", surface = "draft" }: { id: string; locale?: PortfolioLocale; surface?: PortfolioSurface }) {
  useEffect(() => {
    // A direct entry to another case must not reuse an unrelated card's saved position.
    if (origin?.id !== id || origin?.locale !== locale || origin?.surface !== surface) origin = null;
    document.getElementById("case-heading")?.focus({ preventScroll: true });
  }, [id, locale, surface]);
  return null;
}
