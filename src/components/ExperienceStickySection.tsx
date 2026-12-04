"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCE_TIMELINE, STICKY_HIGHLIGHTS, type Locale } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";
import RoughAnnotate, { AnnotatedText, type RoughPhraseSpec } from "./RoughAnnotate";
import ImageLightboxModal, { type LightboxImageState } from "./ImageLightboxModal";

const STICKY_CARD_ANNOTATIONS: Record<
  string,
  Record<
    Locale,
    {
      title?: RoughPhraseSpec[];
      summary?: RoughPhraseSpec[];
      bullets?: RoughPhraseSpec[];
    }
  >
> = {
  "hmif-president": {
    en: {
      title: [{ phrase: "President of HMIF", type: "underline", color: "#0016EC" }],
      summary: [{ phrase: "six flagship", type: "highlight", color: "#FFE2B5" }],
      bullets: [{ phrase: "100+ GDG Event sponsors", type: "box", color: "#0016EC" }],
    },
    id: {
      title: [{ phrase: "Ketua Himpunan", type: "underline", color: "#0016EC" }],
      summary: [{ phrase: "enam program kerja unggulan", type: "highlight", color: "#FFE2B5" }],
      bullets: [{ phrase: "100+ sponsor acara GDG", type: "box", color: "#0016EC" }],
    },
  },
  "assistant-lecturer": {
    en: {
      title: [{ phrase: "5+ Courses", type: "circle", color: "#FF8F00", padding: [2, 7, 2, 7] }],
      summary: [{ phrase: "live code reviews", type: "highlight", color: "#DDE8FF" }],
      bullets: [{ phrase: "SMAK 2 Bandung", type: "underline", color: "#0016EC" }],
    },
    id: {
      title: [
        { phrase: "5+ Mata Kuliah", type: "circle", color: "#FF8F00", padding: [2, 7, 2, 7] },
      ],
      summary: [{ phrase: "evaluasi kode langsung", type: "highlight", color: "#DDE8FF" }],
      bullets: [{ phrase: "SMAK 2 Bandung", type: "underline", color: "#0016EC" }],
    },
  },
  "brics-award": {
    en: {
      title: [{ phrase: "4.00 SGPA", type: "highlight", color: "#FFE2B5" }],
      summary: [{ phrase: "Project SkyLungs", type: "box", color: "#0016EC" }],
      bullets: [{ phrase: "Most Outstanding recognition", type: "underline", color: "#0016EC" }],
    },
    id: {
      title: [{ phrase: "IPS 4.00", type: "highlight", color: "#FFE2B5" }],
      summary: [{ phrase: "proyek SkyLungs", type: "box", color: "#0016EC" }],
      bullets: [{ phrase: "penghargaan inovasi", type: "underline", color: "#0016EC" }],
    },
  },
  "google-student-ambassador": {
    en: {
      summary: [{ phrase: "12,000 students nationwide", type: "highlight", color: "#DDE8FF" }],
      bullets: [
        { phrase: "7-course Google Project Management", type: "underline", color: "#0016EC" },
        { phrase: "60 hours", type: "circle", color: "#FF8F00", padding: [1, 6, 1, 6] },
      ],
    },
    id: {
      summary: [{ phrase: "12.000 mahasiswa se-Indonesia", type: "highlight", color: "#DDE8FF" }],
      bullets: [
        { phrase: "7 kursus Google Project Management", type: "underline", color: "#0016EC" },
        { phrase: "60 jam", type: "circle", color: "#FF8F00", padding: [1, 6, 1, 6] },
      ],
    },
  },
  "community-social-impact": {
    en: {
      summary: [{ phrase: "local communities and children", type: "highlight", color: "#FFE2B5" }],
      bullets: [
        { phrase: "traditional Indonesian games", type: "box", color: "#0016EC" },
        { phrase: "LKSA Rumah Pengharapan Baru", type: "underline", color: "#0016EC" },
      ],
    },
    id: {
      summary: [{ phrase: "masyarakat dan anak-anak", type: "highlight", color: "#FFE2B5" }],
      bullets: [
        { phrase: "permainan tradisional Indonesia", type: "box", color: "#0016EC" },
        { phrase: "LKSA Rumah Pengharapan Baru", type: "underline", color: "#0016EC" },
      ],
    },
  },
};

const TIMELINE_ROLE_ANNOTATIONS: Record<string, Record<Locale, RoughPhraseSpec[]>> = {
  "maranatha-academic:0": {
    en: [{ phrase: "1-on-1 code reviews", type: "highlight", color: "#DDE8FF" }],
    id: [{ phrase: "evaluasi kode langsung", type: "highlight", color: "#DDE8FF" }],
  },
  "maranatha-academic:1": {
    en: [
      { phrase: "SMAK 2 Bandung", type: "box", color: "#0016EC" },
      { phrase: "Microsoft Excel data analysis", type: "underline", color: "#0016EC" },
    ],
    id: [
      { phrase: "SMAK 2 Bandung", type: "box", color: "#0016EC" },
      { phrase: "analisis data Microsoft Excel", type: "underline", color: "#0016EC" },
    ],
  },
  "maranatha-academic:2": {
    en: [
      { phrase: "perfect 4.00 SGPA", type: "highlight", color: "#FFE2B5" },
      { phrase: "Project SkyLungs", type: "circle", color: "#FF8F00", padding: [2, 6, 2, 6] },
    ],
    id: [
      { phrase: "IPS sempurna 4.00", type: "highlight", color: "#FFE2B5" },
      { phrase: "proyek SkyLungs", type: "circle", color: "#FF8F00", padding: [2, 6, 2, 6] },
    ],
  },
  "hmif-maranatha:0": {
    en: [
      { phrase: "Overall Person in Charge (PIC)", type: "underline", color: "#0016EC" },
      { phrase: "6 flagship initiatives", type: "highlight", color: "#FFE2B5" },
    ],
    id: [
      { phrase: "Penanggung jawab puncak (PIC)", type: "underline", color: "#0016EC" },
      { phrase: "6 program kerja unggulan", type: "highlight", color: "#FFE2B5" },
    ],
  },
  "hmif-maranatha:1": {
    en: [
      { phrase: "Capacipi", type: "circle", color: "#FF8F00", padding: [1, 6, 1, 6] },
      { phrase: "100+ sponsors", type: "highlight", color: "#DDE8FF" },
    ],
    id: [
      { phrase: "Capacipi", type: "circle", color: "#FF8F00", padding: [1, 6, 1, 6] },
      { phrase: "100+ calon sponsor", type: "highlight", color: "#DDE8FF" },
    ],
  },
  "community-outreach:0": {
    en: [
      { phrase: "23 Paskal", type: "circle", color: "#FF8F00", padding: [1, 6, 1, 6] },
      { phrase: "traditional archipelago games", type: "highlight", color: "#FFE2B5" },
    ],
    id: [
      { phrase: "23 Paskal Bandung", type: "circle", color: "#FF8F00", padding: [1, 6, 1, 6] },
      { phrase: "permainan tradisional Nusantara", type: "highlight", color: "#FFE2B5" },
    ],
  },
  "community-outreach:1": {
    en: [
      { phrase: "LKSA Rumah Pengharapan Baru", type: "box", color: "#0016EC" },
      { phrase: "inclusive group games", type: "highlight", color: "#DDE8FF" },
    ],
    id: [
      { phrase: "LKSA Rumah Pengharapan Baru", type: "box", color: "#0016EC" },
      { phrase: "bakti sosial", type: "highlight", color: "#DDE8FF" },
    ],
  },
  "google-and-ukor:0": {
    en: [
      { phrase: "12,000 university students nationwide", type: "highlight", color: "#FFE2B5" },
      { phrase: "Google AI adoption", type: "underline", color: "#0016EC" },
    ],
    id: [
      { phrase: "12.000 pendaftar mahasiswa", type: "highlight", color: "#FFE2B5" },
      { phrase: "adopsi teknologi Google AI", type: "underline", color: "#0016EC" },
    ],
  },
  "google-and-ukor:1": {
    en: [
      { phrase: "Free Fire Esports division", type: "underline", color: "#0016EC" },
      { phrase: "ICONIC 2025", type: "box", color: "#0016EC" },
    ],
    id: [
      { phrase: "Kabinet Divisi Esports Free Fire", type: "underline", color: "#0016EC" },
      { phrase: "ICONIC 2025", type: "box", color: "#0016EC" },
    ],
  },
  "google-and-ukor:2": {
    en: [{ phrase: "E-Sports, Dodgeball, and Volleyball", type: "highlight", color: "#DDE8FF" }],
    id: [{ phrase: "E-Sports, Dodgeball, Voli", type: "highlight", color: "#DDE8FF" }],
  },
};

export default function ExperienceStickySection() {
  const { locale, t } = useLanguage();
  const wrapperRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [lightboxItem, setLightboxItem] = useState<LightboxImageState | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const track = trackRef.current;
    if (!track) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".sticky-card-item", track);
      if (cards.length < 2) return;

      const getPinTop = () => getComputedStyle(cards[0]).top || "108px";
      const lastCard = cards[cards.length - 1];

      cards.forEach((card, i) => {
        const depth = cards.length - 1 - i;
        if (!depth) return;

        const face = card.querySelector<HTMLElement>(".sticky-card-face");

        const stConfig: ScrollTrigger.Vars = {
          trigger: card,
          start: () => `top ${getPinTop()}`,
          endTrigger: lastCard,
          end: () => `top ${getPinTop()}`,
          scrub: true,
          invalidateOnRefresh: true,
        };

        gsap.to(card, {
          scale: 1 - 0.06 * depth,
          y: -16 * depth,
          ease: "none",
          scrollTrigger: { ...stConfig },
        });

        if (face) {
          gsap.to(face, {
            opacity: 0.08,
            ease: "none",
            scrollTrigger: { ...stConfig },
          });
        }
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 260);
    return () => clearTimeout(id);
  }, [locale]);

  return (
    <section
      id="experience-section"
      ref={wrapperRef}
      className="relative w-full py-24 sm:py-32 border-t border-theme-border bg-bg"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Part 1: ATM Discovermarket Two-Column Sticky Spotlight Layout */}
        <div className="sticky-spotlight-grid">
          {/* Left Column: 5 Clean Editorial Stacking Sticky Cards with Varied RoughNotation */}
          <div ref={trackRef} className="flex flex-col gap-5">
            {STICKY_HIGHLIGHTS.map((card) => {
              const cardSpecs = STICKY_CARD_ANNOTATIONS[card.id]?.[locale];
              return (
                <article
                  key={card.id}
                  className="sticky-card-item min-h-[320px] sm:min-h-[345px] rounded-3xl border border-theme-border-strong/80 bg-bg-alt text-fg shadow-[0_18px_46px_var(--color-card-shadow)]"
                >
                  <div className="sticky-card-face relative h-full p-6 sm:p-8 flex flex-col justify-between gap-6">
                    {/* Top Row: Plain Clean Category Label + Period */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-theme-border/80">
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent font-semibold">
                        {card.category[locale]}
                      </span>
                      <span className="font-mono text-xs text-fg-subtle">
                        {card.period[locale]}
                      </span>
                    </div>

                    {/* Middle Content: Title, Organization, Summary & Bullets */}
                    <div>
                      <h3
                        className="text-2xl sm:text-[1.65rem] font-bold leading-snug text-fg"
                        style={{ letterSpacing: "-0.03em" }}
                      >
                        <AnnotatedText
                          text={card.title[locale]}
                          specs={cardSpecs?.title}
                          watchKey={locale}
                        />
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-accent mt-1">
                        {card.organization[locale]}
                      </p>

                      <p className="text-sm sm:text-[0.95rem] text-fg-muted mt-3 leading-relaxed">
                        <AnnotatedText
                          text={card.summary[locale]}
                          specs={cardSpecs?.summary}
                          watchKey={locale}
                        />
                      </p>

                      <ul className="mt-4 space-y-2 border-l-2 border-theme-border pl-4">
                        {card.bullets[locale].map((b, idx) => (
                          <li
                            key={idx}
                            className="text-xs sm:text-sm text-fg-muted leading-relaxed"
                          >
                            <AnnotatedText
                              text={b}
                              specs={cardSpecs?.bullets}
                              watchKey={locale}
                            />
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bottom Index Signature */}
                    <div className="flex items-end justify-between pt-2 border-t border-theme-border/80">
                      <span className="text-xs font-mono uppercase tracking-[0.18em] text-fg-subtle">
                        MILESTONE {card.index} / 0{STICKY_HIGHLIGHTS.length}
                      </span>
                      <span className="editorial-display text-4xl sm:text-5xl text-accent leading-none">
                        {card.index}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right Column: Sticky Editorial Headline with Playful 3-Style RoughNotation Sequence */}
          <div className="sticky-spotlight-headline relative lg:text-right flex flex-col lg:items-end">
            <span className="editorial-eyebrow text-accent mb-4">{t.experience.eyebrow}</span>
            <h2 className="editorial-display text-fg text-4xl sm:text-6xl lg:text-[4.15rem] leading-[1.16]">
              <RoughAnnotate
                type="highlight"
                color="#FFE2B5"
                padding={[1, 5, 1, 5]}
                delayMs={120}
                watchKey={locale}
              >
                {t.experience.stickyLeadHighlight}
              </RoughAnnotate>
              <span>{t.experience.stickyMiddleConnector}</span>
              <RoughAnnotate
                type="circle"
                color="#FF8F00"
                strokeWidth={2}
                padding={[1, 8, 1, 8]}
                delayMs={420}
                watchKey={locale}
              >
                {t.experience.stickyMiddleCircle}
              </RoughAnnotate>
              <span>{t.experience.stickyMiddleAfter}</span>
              <RoughAnnotate
                type="underline"
                color="#0016EC"
                strokeWidth={2.8}
                padding={5}
                delayMs={720}
                watchKey={locale}
                className="text-accent"
              >
                {t.experience.stickyHeadlineAccent}
              </RoughAnnotate>
            </h2>
            <p className="text-base sm:text-lg text-fg-muted mt-6 max-w-md leading-relaxed">
              {t.experience.stickySubcopy}
            </p>
          </div>
        </div>

        {/* Part 2: Always-Visible Complete Experience Log with Varied RoughNotation & Inline Media */}
        <div className="mt-24 pt-16 border-t-[1.5px] border-theme-border">
          <div className="mb-12 relative">
            <span className="editorial-eyebrow text-accent block mb-2.5">
              {t.experience.timelineEyebrow}
            </span>
            <h3
              className="editorial-display text-fg text-3xl sm:text-5xl"
              style={{ letterSpacing: "-0.04em" }}
            >
              <span>{t.experience.timelineHeadingBefore}</span>
              <RoughAnnotate
                type="bracket"
                brackets={["left", "right"]}
                color="#0016EC"
                strokeWidth={2.2}
                padding={[2, 8, 2, 8]}
                watchKey={locale}
                className="mx-1.5 inline-block text-accent"
              >
                {t.experience.timelineHeadingAccent}
              </RoughAnnotate>
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {EXPERIENCE_TIMELINE.map((group) => (
              <div
                key={group.id}
                className="relative rounded-3xl bg-bg-alt border border-theme-border p-6 sm:p-8 flex flex-col gap-6 shadow-[0_10px_30px_var(--color-card-shadow)]"
              >
                <div className="border-b border-theme-border pb-4">
                  <h4
                    className="text-xl sm:text-2xl font-bold text-fg"
                    style={{ letterSpacing: "-0.03em" }}
                  >
                    {group.organization[locale]}
                  </h4>
                  <p className="text-xs font-mono text-fg-subtle mt-1.5">
                    {group.duration[locale]} · {group.location[locale]}
                  </p>
                </div>

                <div className="space-y-7">
                  {group.roles.map((role, rIdx) => {
                    const roleKey = `${group.id}:${rIdx}`;
                    const roleSpecs = TIMELINE_ROLE_ANNOTATIONS[roleKey]?.[locale];
                    return (
                      <div
                        key={rIdx}
                        className="relative pl-4 sm:pl-5 border-l-2 border-accent/45 space-y-3"
                      >
                        <div>
                          <div className="text-base font-semibold text-fg leading-snug">
                            {role.title[locale]}
                          </div>
                          <div className="text-xs font-mono text-accent mt-1">
                            {role.period[locale]}
                          </div>
                        </div>

                        <ul className="space-y-2">
                          {role.bullets[locale].map((item, bIdx) => (
                            <li
                              key={bIdx}
                              className="text-xs sm:text-sm text-fg-muted leading-relaxed"
                            >
                              <AnnotatedText
                                text={item}
                                specs={roleSpecs}
                                watchKey={locale}
                              />
                            </li>
                          ))}
                        </ul>

                        {/* Related Documentation Photos & Certificates Placed Directly Below */}
                        {role.media && role.media.length > 0 && (
                          <div
                            className={`pt-2 grid gap-3 ${
                              role.media.length > 1
                                ? "grid-cols-1 sm:grid-cols-2"
                                : "grid-cols-1 max-w-md"
                            }`}
                          >
                            {role.media.map((m) => (
                              <button
                                key={m.src}
                                type="button"
                                onClick={() =>
                                  setLightboxItem({
                                    src: m.src,
                                    caption: m.caption[locale],
                                  })
                                }
                                className="group text-left rounded-2xl overflow-hidden border border-theme-border bg-surface hover:border-accent transition-all cursor-pointer"
                              >
                                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                                  <Image
                                    src={m.src}
                                    alt={m.caption[locale]}
                                    fill
                                    sizes="(max-width: 768px) 90vw, 340px"
                                    className={
                                      m.kind === "certificate"
                                        ? "object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                                        : "object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                                    }
                                  />
                                </div>
                                <div className="px-3.5 py-2.5 bg-bg-alt border-t border-theme-border flex items-center justify-between gap-2">
                                  <span className="text-[0.73rem] font-medium text-fg leading-snug line-clamp-2">
                                    {m.caption[locale]}
                                  </span>
                                  <span className="font-mono text-[0.65rem] text-accent shrink-0 opacity-75 group-hover:opacity-100">
                                    ↗
                                  </span>
                                </div>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ImageLightboxModal
        item={lightboxItem}
        closeLabel={t.projects.modal.close}
        onClose={() => setLightboxItem(null)}
      />
    </section>
  );
}
