"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/context/LanguageContext";

export default function HorizontalMarquee() {
  const { locale, t } = useLanguage();
  const wrapperRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const wrapper = wrapperRef.current;
    const sticky = stickyRef.current;
    const text = textRef.current;
    if (!wrapper || !sticky || !text) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const chars = text.querySelectorAll(".hs-char");

      const getPinDistance = () => {
        const textWidth = text.scrollWidth;
        const viewport = window.innerWidth;
        return Math.max(textWidth - viewport * 0.15, viewport * 0.9);
      };

      const scrollTween = gsap.to(text, {
        xPercent: -106,
        ease: "none",
        scrollTrigger: {
          trigger: sticky,
          start: "top top",
          end: () => `+=${getPinDistance()}`,
          scrub: 0.5,
          pin: sticky,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      chars.forEach((char, idx) => {
        const yOff = ((idx % 5) - 2) * 55;
        const rot = ((idx % 7) - 3) * 4;
        gsap.from(char, {
          yPercent: yOff,
          rotation: rot,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: char,
            containerAnimation: scrollTween,
            start: "left 100%",
            end: "left 35%",
            scrub: 0.8,
          },
        });
      });
    }, wrapper);

    return () => ctx.revert();
  }, [locale]);

  const words = t.marquee.statement.split(" ");

  return (
    <section ref={wrapperRef} className="relative w-full h-auto bg-bg border-t border-theme-border">
      <div
        ref={stickyRef}
        className="relative w-full h-[68vh] sm:h-[85vh] flex items-center overflow-hidden bg-bg select-none"
      >
        <h3
          ref={textRef}
          className="editorial-display lowercase text-fg whitespace-nowrap flex pl-[100vw] text-[clamp(2.5rem,12vw,10.5rem)] pointer-events-none"
        >
          {words.map((word, wIdx) => (
            <span
              key={`${locale}-${wIdx}`}
              className={`inline-block whitespace-nowrap ${word === "Web" ? "text-accent" : ""}`}
            >
              {word.split("").map((ch, cIdx) => (
                <span
                  key={cIdx}
                  className={`hs-char inline-block will-change-transform ${
                    ch === "&" || ch === "." ? "text-warm" : ""
                  }`}
                >
                  {ch}
                </span>
              ))}
              {wIdx < words.length - 1 && (
                <span className="hs-char inline-block">&nbsp;</span>
              )}
            </span>
          ))}
        </h3>
      </div>
    </section>
  );
}
