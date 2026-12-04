"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";
import RoughAnnotate from "./RoughAnnotate";

export default function AboutSection() {
  const { locale, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [useAltPhoto, setUseAltPhoto] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const portraitScale = useTransform(scrollYProgress, [0.1, 0.6], [0.97, 1.03]);

  const activePhoto = useAltPhoto
    ? PROFILE.images.secondaryPortrait
    : PROFILE.images.primaryPortrait;

  return (
    <section
      id="about-section"
      ref={sectionRef}
      className="relative w-full py-24 sm:py-32 lg:py-36 overflow-hidden bg-bg"
    >
      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Clean Editorial Header with Subtle RoughNotation Underline */}
        <div className="mb-14 sm:mb-20">
          <p className="editorial-eyebrow text-accent mb-4">{t.about.eyebrow}</p>
          <h2 className="editorial-display text-fg text-5xl sm:text-7xl lg:text-[6.6rem]">
            <span className="block">{t.about.headlineLine1}</span>
            <span className="block sm:pl-16 lg:pl-28 text-accent mt-1">
              <RoughAnnotate
                type="underline"
                color="#0016EC"
                strokeWidth={2.5}
                padding={6}
                watchKey={locale}
              >
                {t.about.headlineLine2}
              </RoughAnnotate>
            </span>
          </h2>
        </div>

        {/* 12-Column Balanced Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Portrait + 4 Key Metrics */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none rounded-3xl overflow-hidden border border-theme-border bg-bg-alt shadow-lg">
              <motion.div style={{ scale: portraitScale }} className="relative w-full h-full">
                <Image
                  src={activePhoto}
                  alt={PROFILE.name}
                  fill
                  sizes="(max-width: 1024px) 90vw, 480px"
                  className="object-cover"
                />
              </motion.div>

              <button
                type="button"
                onClick={() => setUseAltPhoto((prev) => !prev)}
                className="absolute bottom-4 right-4 z-20 rounded-full bg-black/75 hover:bg-accent backdrop-blur-md text-white px-4 py-2 text-xs font-mono tracking-wider transition-colors cursor-pointer"
              >
                {t.about.photoToggleLabel} ·{" "}
                <span className="text-warm font-bold">{useAltPhoto ? "02 / 02" : "01 / 02"}</span>
              </button>
            </div>

            {/* 2x2 Key Metrics Grid */}
            <div className="grid grid-cols-2 gap-3.5">
              {PROFILE.metrics.map((m) => (
                <div
                  key={m.value + m.label.en}
                  className="rounded-2xl bg-bg-alt border border-theme-border p-4 sm:p-5 transition-colors hover:border-accent/50"
                >
                  <div className="editorial-display text-3xl sm:text-4xl text-accent">
                    {m.value}
                    {m.suffix && <span>{m.suffix}</span>}
                  </div>
                  <div className="text-sm font-semibold text-fg mt-1.5">{m.label[locale]}</div>
                  <p className="text-xs text-fg-muted mt-1 leading-relaxed">{m.detail[locale]}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Bio (with RoughNotation highlight on 4.00 SGPA) + Clean Typography Skills + 2x2 Pillars */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            <div className="space-y-5 text-lg sm:text-xl lg:text-[1.32rem] text-fg leading-relaxed font-normal">
              <p>{PROFILE.bioLead[locale]}</p>
              <p className="text-fg-muted text-base sm:text-lg leading-relaxed">
                {PROFILE.bioSecondaryBeforeHighlight[locale]}
                <RoughAnnotate
                  type="highlight"
                  color="#FFE0B2"
                  multiline
                  padding={[2, 4, 2, 4]}
                  watchKey={locale}
                  className="text-fg font-medium"
                >
                  {PROFILE.bioSecondaryHighlight[locale]}
                </RoughAnnotate>
                {PROFILE.bioSecondaryAfterHighlight[locale]}
              </p>
            </div>

            {/* Clean Unboxed Core Competencies List (No sudden background pills behind text) */}
            <div className="border-t border-theme-border pt-6">
              <div className="editorial-eyebrow text-fg-subtle mb-3">{t.about.topSkillsLabel}</div>
              <p className="text-sm sm:text-base text-fg font-medium leading-relaxed">
                {PROFILE.topSkills[locale].join("  ·  ")}
              </p>
            </div>

            {/* ATM 2x2 Inline Core Pillars Grid */}
            <div className="pt-1">
              <div className="flex items-center justify-between border-b-[1.5px] border-theme-border pb-3 mb-1">
                <span className="editorial-eyebrow text-fg">{t.about.capabilitiesLabel}</span>
                <span className="font-mono text-xs text-fg-subtle">01 / 04</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 border-t-[1.5px] border-theme-border">
                {t.about.capabilities.map((cap, idx) => {
                  const isOddCol = idx % 2 === 0;
                  return (
                    <article
                      key={cap.title}
                      className={`py-6 border-b-[1.5px] border-theme-border flex flex-col justify-between ${
                        isOddCol ? "sm:pr-6 sm:border-r-[1.5px]" : "sm:pl-6"
                      }`}
                    >
                      <div>
                        <span className="font-mono text-xs font-semibold text-warm">0{idx + 1}</span>
                        <h3
                          className="text-xl font-semibold text-fg mt-1.5"
                          style={{ letterSpacing: "-0.03em" }}
                        >
                          {cap.title}
                        </h3>
                        <p className="text-sm text-fg-muted mt-2 leading-relaxed">{cap.body}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
