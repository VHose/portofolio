"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PROFILE } from "@/data/profile";
import { scrollToSection } from "./SmoothScroll";

export default function Navbar() {
  const { locale, setLocale, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { label: t.nav.home, target: "top" },
    { label: t.nav.about, target: "about-section" },
    { label: t.nav.experience, target: "experience-section" },
    { label: t.nav.projects, target: "projects-section" },
    { label: t.nav.credentials, target: "credentials-section" },
    { label: t.nav.contact, target: "contact-section" },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.addEventListener("mousedown", onOutside);
    }
    return () => document.removeEventListener("mousedown", onOutside);
  }, [menuOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      window.__lenis?.stop();
    } else {
      document.body.style.overflow = "";
      window.__lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavigate = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    setMenuOpen(false);
    setMobileOpen(false);
    setTimeout(() => scrollToSection(target), 40);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${
          scrolled
            ? "py-3.5 bg-bg/88 backdrop-blur-xl border-b border-theme-border/80 shadow-[0_4px_24px_var(--color-card-shadow)]"
            : "py-5 lg:py-7 bg-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 flex items-center justify-between">
          {/* Clean Editorial Brand Wordmark (No decorative dot) */}
          <a
            href="#"
            onClick={(e) => handleNavigate(e, "top")}
            className="text-fg hover:text-accent transition-colors font-bold tracking-tight text-lg sm:text-xl cursor-pointer"
            style={{ letterSpacing: "-0.04em" }}
          >
            VALENTINO HOSE
          </a>

          {/* Desktop Action Cluster: CTA + Menu (Language Switcher inside Menu) */}
          <div className="hidden lg:flex items-center gap-2.5" ref={dropdownRef}>
            {/* Let's Talk CTA */}
            <a
              href="#contact-section"
              onClick={(e) => handleNavigate(e, "contact-section")}
              className="nav-pill nav-pill-dark cursor-pointer"
            >
              <span>{t.nav.letsTalk}</span>
            </a>

            {/* Clean Typographic Menu Trigger + Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
                className="nav-pill nav-pill-light cursor-pointer"
              >
                {menuOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <span>{t.nav.menuLabel}</span>
                )}
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <div className="absolute top-[3.3rem] right-0 w-[21rem] flex flex-col gap-2.5 pt-1">
                    <motion.nav
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{ type: "spring", stiffness: 340, damping: 28 }}
                      className="rounded-2xl bg-bg-alt border border-theme-border p-6 shadow-2xl flex flex-col"
                    >
                      <div className="flex items-center justify-between gap-3 pb-3.5 mb-2 border-b border-theme-border">
                        <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-fg-muted">
                          {t.nav.langLabel}
                        </span>
                        <div
                          role="group"
                          aria-label={t.nav.langLabel}
                          className="h-8 rounded-full p-0.5 flex items-center gap-0.5 border border-theme-border-strong/70"
                          style={{ backgroundColor: "var(--color-btn-light-bg)" }}
                        >
                          {(["en", "id"] as const).map((lang) => {
                            const active = locale === lang;
                            return (
                              <button
                                key={lang}
                                type="button"
                                onClick={() => setLocale(lang)}
                                aria-pressed={active}
                                className={`relative px-3 h-full rounded-full text-[0.7rem] font-bold tracking-wider uppercase transition-colors duration-200 cursor-pointer ${
                                  active ? "text-white" : "text-fg-muted hover:text-fg"
                                }`}
                              >
                                {active && (
                                  <motion.span
                                    layoutId="desktop-lang-pill"
                                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                                    className="absolute inset-0 rounded-full bg-accent"
                                  />
                                )}
                                <span className="relative z-10">{lang.toUpperCase()}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {navItems.map((item, idx) => (
                        <a
                          key={item.target}
                          href={item.target === "top" ? "#" : `#${item.target}`}
                          onClick={(e) => handleNavigate(e, item.target)}
                          className="group flex items-center justify-between py-2.5 text-xl font-semibold text-fg hover:text-accent transition-colors border-b last:border-b-0 border-theme-border/60"
                          style={{ letterSpacing: "-0.03em" }}
                        >
                          <span>{item.label}</span>
                          <span className="font-mono text-xs text-fg-subtle group-hover:text-warm transition-colors">
                            0{idx + 1}
                          </span>
                        </a>
                      ))}
                    </motion.nav>

                    <motion.div
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 14 }}
                      transition={{ type: "spring", stiffness: 340, damping: 28, delay: 0.03 }}
                      className="rounded-2xl bg-bg-alt border border-theme-border p-6 shadow-2xl"
                    >
                      <p
                        className="text-xl font-semibold text-fg leading-snug"
                        style={{ letterSpacing: "-0.03em" }}
                      >
                        {t.nav.menuPromptTop}
                        <br />
                        <span className="text-accent">{t.nav.menuPromptBottom}</span>
                      </p>
                      <div className="mt-4 flex flex-col gap-2">
                        <a
                          href={`mailto:${PROFILE.contact.email}`}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center justify-center rounded-xl bg-fg text-bg px-4 py-3 text-xs font-bold tracking-[0.18em] hover:bg-accent hover:text-white transition-colors"
                        >
                          <span>{t.nav.emailBtn}</span>
                        </a>
                        <a
                          href={PROFILE.contact.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center justify-center rounded-xl border-[1.5px] border-fg text-fg px-4 py-3 text-xs font-bold tracking-[0.18em] hover:bg-accent-soft transition-colors"
                        >
                          <span>{t.nav.whatsappBtn}</span>
                        </a>
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Compact Menu Trigger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
              className="h-9 px-4 rounded-full text-xs font-bold tracking-wider nav-pill-dark cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <span>{t.nav.menuLabel}</span>}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[999] bg-bg lg:hidden flex flex-col pt-24 pb-8 px-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-3 pb-4 mb-2 border-b border-theme-border">
              <span className="editorial-eyebrow text-fg-muted">{t.nav.langLabel}</span>
              <div
                role="group"
                aria-label={t.nav.langLabel}
                className="h-9 rounded-full p-1 flex items-center gap-0.5 border border-theme-border-strong/70"
                style={{ backgroundColor: "var(--color-btn-light-bg)" }}
              >
                {(["en", "id"] as const).map((lang) => {
                  const active = locale === lang;
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLocale(lang)}
                      aria-pressed={active}
                      className={`relative px-3.5 h-full rounded-full text-xs font-bold tracking-wider uppercase transition-colors duration-200 cursor-pointer ${
                        active ? "text-white" : "text-fg-muted hover:text-fg"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="mobile-lang-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-accent"
                        />
                      )}
                      <span className="relative z-10">{lang.toUpperCase()}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <nav className="flex flex-col">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.target}
                  href={item.target === "top" ? "#" : `#${item.target}`}
                  onClick={(e) => handleNavigate(e, item.target)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.3 }}
                  className="flex items-center justify-between py-4 border-b border-theme-border text-2xl sm:text-3xl font-semibold text-fg hover:text-accent transition-colors"
                  style={{ letterSpacing: "-0.04em" }}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-sm text-warm">0{i + 1}</span>
                </motion.a>
              ))}
            </nav>

            <div className="mt-auto pt-8 flex flex-col gap-3">
              <p className="editorial-eyebrow text-fg-muted">{t.nav.getInTouch}</p>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center bg-fg text-bg rounded-full px-6 py-4 text-xs font-bold tracking-[0.2em]"
              >
                <span>{t.nav.emailBtn}</span>
              </a>
              <a
                href={PROFILE.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center border-2 border-fg text-fg rounded-full px-6 py-4 text-xs font-bold tracking-[0.2em]"
              >
                <span>{t.nav.whatsappBtn}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
