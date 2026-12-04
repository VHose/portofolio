"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactSection() {
  const { locale, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const chars = headlineRef.current?.querySelectorAll(".ct-char") ?? [];
      if (!chars.length) return;

      gsap.from(chars, {
        opacity: 0,
        yPercent: 95,
        duration: 1.0,
        stagger: { amount: 0.45, from: "start" },
        ease: "power3.out",
        scrollTrigger: {
          trigger: headlineRef.current,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [locale]);

  return (
    <section
      id="contact-section"
      ref={sectionRef}
      className="relative w-full min-h-[76vh] py-24 sm:py-32 px-5 sm:px-8 border-t border-theme-border bg-bg flex flex-col items-center justify-center text-center overflow-hidden"
    >
      <p className="editorial-eyebrow text-fg-muted mb-4 max-w-xl">{t.contact.eyebrow}</p>

      <h2
        ref={headlineRef}
        className="editorial-display lowercase text-fg text-[clamp(3.4rem,16vw,14rem)] leading-[0.9] select-none"
      >
        {t.contact.headline.split("").map((ch, idx) => (
          <span
            key={`${locale}-${idx}`}
            className={`ct-char inline-block will-change-transform ${ch === "." ? "text-warm" : ""}`}
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </h2>

      <p className="text-base sm:text-lg text-fg-muted max-w-xl mt-6 leading-relaxed">
        {t.contact.subcopy}
      </p>

      <a
        href={`mailto:${PROFILE.contact.email}`}
        className="mt-6 text-lg sm:text-2xl font-semibold text-fg hover:text-accent border-b-2 border-warm hover:border-accent pb-1 transition-colors break-all"
      >
        {PROFILE.contact.email}
      </a>

      {/* Clean Typographic Action Buttons */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5 w-full max-w-2xl">
        <a
          href={`mailto:${PROFILE.contact.email}`}
          className="inline-flex items-center justify-center rounded-full bg-fg text-bg hover:bg-accent hover:text-white border-2 border-fg hover:border-accent px-7 py-4 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300"
        >
          <span>{t.contact.sayHello}</span>
        </a>

        <a
          href={PROFILE.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-transparent text-fg hover:bg-accent-soft border-2 border-fg px-7 py-4 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300"
        >
          <span>{t.contact.whatsapp}</span>
        </a>

        <a
          href={PROFILE.contact.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-bg-alt text-fg hover:border-accent hover:text-accent border-[1.5px] border-theme-border-strong px-6 py-4 text-xs font-bold tracking-[0.18em] uppercase transition-all duration-300"
        >
          <span>{t.contact.linkedin}</span>
        </a>

        <a
          href={PROFILE.contact.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-bg-alt text-fg hover:border-accent hover:text-accent border-[1.5px] border-theme-border-strong px-6 py-4 text-xs font-bold tracking-[0.18em] uppercase transition-all duration-300"
        >
          <span>{t.contact.github}</span>
        </a>
      </div>
    </section>
  );
}
