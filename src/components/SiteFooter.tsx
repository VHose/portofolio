"use client";

import React from "react";
import { PROFILE } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";
import { scrollToSection } from "./SmoothScroll";

export default function SiteFooter() {
  const { locale, t } = useLanguage();

  const exploreLinks = [
    { label: t.nav.about, target: "about-section" },
    { label: t.nav.experience, target: "experience-section" },
    { label: t.nav.projects, target: "projects-section" },
    { label: t.nav.credentials, target: "credentials-section" },
    { label: t.nav.contact, target: "contact-section" },
  ];

  return (
    <footer
      id="main-footer"
      className="relative z-[950] w-full bg-bg text-fg border-t-2 border-theme-border pt-16 sm:pt-20 pb-10 px-5 sm:px-8 lg:px-14"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 pb-14 border-b-[1.5px] border-theme-border">
          {/* Brand Column */}
          <div className="max-w-md space-y-4">
            <button
              type="button"
              onClick={() => scrollToSection("top")}
              className="editorial-display text-4xl sm:text-5xl text-fg hover:text-accent transition-colors text-left cursor-pointer"
            >
              VALENTINO HOSE
            </button>
            <p className="text-sm sm:text-base text-fg-muted leading-relaxed">
              {t.footer.taglineLine1} <br />
              {t.footer.taglineLine2}
            </p>

            {/* Clean Typographic Social Links (No circular icon buttons) */}
            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-mono uppercase tracking-[0.16em]">
              <a
                href={PROFILE.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-fg hover:text-accent transition-colors font-semibold"
              >
                LinkedIn <span className="text-warm">↗</span>
              </a>
              <a
                href={PROFILE.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-fg hover:text-accent transition-colors font-semibold"
              >
                GitHub <span className="text-warm">↗</span>
              </a>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="text-fg hover:text-accent transition-colors font-semibold"
              >
                Email <span className="text-warm">↗</span>
              </a>
              <a
                href={PROFILE.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-fg hover:text-accent transition-colors font-semibold"
              >
                WhatsApp <span className="text-warm">↗</span>
              </a>
            </div>
          </div>

          {/* Navigation & Direct Contact Columns */}
          <div className="flex flex-wrap gap-12 sm:gap-20">
            <div className="flex flex-col gap-2.5">
              <h3 className="editorial-eyebrow text-fg mb-2">{t.footer.exploreHeading}</h3>
              {exploreLinks.map((lnk) => (
                <a
                  key={lnk.target}
                  href={`#${lnk.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(lnk.target);
                  }}
                  className="text-sm text-fg-muted hover:text-accent transition-colors w-fit"
                >
                  {lnk.label}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="editorial-eyebrow text-fg mb-2">{t.footer.contactHeading}</h3>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="text-sm text-fg-muted hover:text-accent transition-colors"
              >
                {PROFILE.contact.email}
              </a>
              <a
                href={PROFILE.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-fg-muted hover:text-accent transition-colors"
              >
                WhatsApp: {PROFILE.contact.phoneDisplay}
              </a>
              <span className="text-sm text-fg-muted">
                {PROFILE.location[locale]}
              </span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-fg-subtle font-mono">
          <p>
            © 2026 {PROFILE.name}. {t.footer.rightsReserved}
          </p>
          <p>{t.footer.craftedNote}</p>
        </div>
      </div>
    </footer>
  );
}
