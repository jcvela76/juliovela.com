"use client";

import React, { useEffect, useRef, useState } from "react";
import PortfolioBrand from "./brand";
import PortfolioLanguageLink from "./language-link";
import { portfolioLabels, type PortfolioLocale, type PortfolioSurface } from "@/lib/portfolio-locale";
import styles from "./portfolio.module.css";

const destinations = ["#proyectos", "#experiencia", "#contacto"];

export default function PortfolioHeader({ locale = "es", surface = "draft" }: { locale?: PortfolioLocale; surface?: PortfolioSurface }) {
  const labels = portfolioLabels[locale];
  const links = [labels.projects, labels.experience, labels.contact].map((label, i) => ({ label, href: destinations[i] }));
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const menuRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const unlockRef = useRef<(() => void) | null>(null);
  const homeFrame = useRef(0);

  function focusHome() {
    cancelAnimationFrame(homeFrame.current);
    homeFrame.current = requestAnimationFrame(() => {
      headerRef.current?.querySelector<HTMLAnchorElement>('a[href="#inicio"]')?.focus({ preventScroll: true });
    });
  }

  function closeMenu(restoreFocus = true) {
    unlockRef.current?.();
    dialogRef.current?.close();
    setOpen(false);
    if (restoreFocus) menuRef.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    const syncHash = () => {
      setActive(window.location.hash);
      closeMenu(false);
      if (window.location.hash === "#inicio") focusHome();
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const resize = () => {
      if (desktop.matches) {
        const needsFocus = document.activeElement === menuRef.current || dialogRef.current?.contains(document.activeElement);
        closeMenu(false);
        if (needsFocus) navRef.current?.querySelector("a")?.focus({ preventScroll: true });
      } else if (navRef.current?.contains(document.activeElement)) {
        menuRef.current?.focus();
      }
    };
    setActive(window.location.hash);
    if (window.location.hash === "#inicio") focusHome();
    else if (destinations.includes(window.location.hash)) {
      document.getElementById(window.location.hash.slice(1))?.focus({ preventScroll: true });
    }
    window.addEventListener("hashchange", syncHash);
    desktop.addEventListener("change", resize);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      desktop.removeEventListener("change", resize);
      cancelAnimationFrame(homeFrame.current);
    };
  }, []);

  useEffect(() => {
    const sections = destinations.map(href => ({ href, element: document.getElementById(href.slice(1)) }));
    let frame = 0;
    const update = () => {
      frame = 0;
      // Use the closed first row, so opening the mobile menu cannot change the current section.
      const closedHeight = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--portfolio-header-height")) || 68;
      const threshold = closedHeight + 25;
      let current = "";
      for (const section of sections) {
        if (section.element && section.element.getBoundingClientRect().top <= threshold) current = section.href;
      }
      const contact = sections[sections.length - 1];
      if (contact.element && contact.element.getBoundingClientRect().top < window.innerHeight
        && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = contact.href;
      setActive(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current!;
    const htmlOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const unlock = () => {
      document.documentElement.style.overflow = htmlOverflow;
      unlockRef.current = null;
    };
    unlockRef.current = unlock;
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });
    return () => { unlock(); dialog.close(); };
  }, [open]);

  function navigate(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    closeMenu(false);
    setActive(href);
    // Move keyboard focus before hiding the mobile navigation. Native anchors retain URL/history.
    document.getElementById(href.slice(1))?.focus({ preventScroll: true });
  }

  function homeClick(event: React.MouseEvent<HTMLElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if ((event.target as Element).closest('a[href="#inicio"]')) {
      closeMenu(false);
      focusHome();
    }
  }

  function trapFocus(event: React.KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("a[href], button"));
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }

  const navigationLinks = links.map(link => <a key={link.href} href={link.href}
    aria-current={active === link.href ? "location" : undefined}
    onClick={event => navigate(event, link.href)}>{link.label}</a>);

  return (
    <>
    <header ref={headerRef} className={styles.header} onClickCapture={homeClick}>
      <noscript><style>{`.${styles.header} .${styles.menu}{display:none}.${styles.header} .${styles.navigation}{display:flex}@media(max-width:767px){html:has(.${styles.draft}){--portfolio-header-height:216px}}`}</style></noscript>
      <div className={`${styles.container} ${styles.headerRow}`}>
        <PortfolioBrand locale={locale} />
        <nav ref={navRef} id="portfolio-navigation" aria-label={labels.main} className={styles.navigation}>
          {navigationLinks}
        </nav>
        <div className={styles.headerActions}>
        <PortfolioLanguageLink locale={locale} surface={surface} hash={active || "#inicio"} />
        <button type="button" ref={menuRef} className={styles.menu} aria-label={labels.menu} aria-expanded={open}
          aria-haspopup="dialog" aria-controls="portfolio-mobile-menu" onClick={() => setOpen(true)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
            <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        </div>
      </div>
    </header>
    <dialog ref={dialogRef} id="portfolio-mobile-menu" className={styles.mobileDialog}
      lang={locale} aria-label={labels.navigation} onCancel={event => { event.preventDefault(); closeMenu(); }}
      onKeyDown={trapFocus} onClickCapture={homeClick}>
      <div className={styles.mobileMenuHeader}>
        <PortfolioBrand locale={locale} />
        <div className={styles.headerActions}>
        <PortfolioLanguageLink locale={locale} surface={surface} hash={active || "#inicio"} />
        <button ref={closeRef} type="button" className={styles.menu} aria-label={labels.close} onClick={() => closeMenu()}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
            <line x1="5" y1="5" x2="19" y2="19" /><line x1="19" y1="5" x2="5" y2="19" />
          </svg>
        </button>
        </div>
      </div>
      <nav aria-label={labels.main} className={`${styles.navigation} ${styles.mobileNavigation}`}>
        {navigationLinks}
      </nav>
    </dialog>
    </>
  );
}
