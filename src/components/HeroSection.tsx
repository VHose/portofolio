"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";
import LiquidEtherBackground from "./LiquidEtherBackground";
import { scrollToSection } from "./SmoothScroll";

function SplitDisplayChars({ text }: { text: string }) {
  return (
    <span className="inline-block whitespace-nowrap">
      {text.split("").map((ch, idx) => (
        <span key={idx} className="hero-char inline-block will-change-transform">
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
}

export default function HeroSection() {
  const { locale, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);
  const endLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const chars = headingRef.current?.querySelectorAll(".hero-char") ?? [];

    if (!prefersReduced) {
      document.body.style.overflow = "hidden";
      gsap.set(chars, { autoAlpha: 0, yPercent: 95 });
      gsap.set(portraitRef.current, { autoAlpha: 0, y: 70, scale: 0.9 });
      gsap.set(bottomBarRef.current, { autoAlpha: 0, y: 24 });
    } else if (loaderRef.current) {
      loaderRef.current.style.display = "none";
    }

    gsap.set(endLineRef.current, { scaleX: 0, transformOrigin: "left center" });

    const endLineSt = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "+=360",
      scrub: true,
      animation: gsap.to(endLineRef.current, { scaleX: 1, ease: "none" }),
    });

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        if (loaderRef.current) {
          loaderRef.current.style.pointerEvents = "none";
        }
      },
    });

    if (!prefersReduced) {
      const counter = { val: 0 };
      tl.to(
        counter,
        {
          val: 100,
          duration: 1.15,
          ease: "power2.inOut",
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = String(Math.floor(counter.val));
            }
          },
        },
        0
      )
        .to(
          counterRef.current,
          {
            autoAlpha: 0,
            duration: 0.35,
            ease: "power2.out",
          },
          1.05
        )
        .to(
          loaderRef.current,
          {
            yPercent: -100,
            duration: 0.95,
            ease: "power4.inOut",
          },
          1.1
        )
        .to(
          chars,
          {
            autoAlpha: 1,
            yPercent: 0,
            stagger: { amount: 0.42, from: "start" },
            duration: 0.85,
            ease: "power3.out",
          },
          1.55
        )
        .to(
          portraitRef.current,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
          },
          1.75
        )
        .to(
          bottomBarRef.current,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
          },
          1.92
        );
    }

    const layers = Array.from(section.querySelectorAll<HTMLElement>("[data-depth]"));
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let parallaxRaf = 0;

    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tickParallax = () => {
      curX += (targetX - curX) * 0.07;
      curY += (targetY - curY) * 0.07;
      layers.forEach((el) => {
        const depth = parseFloat(el.dataset.depth || "0");
        el.style.transform = `translate3d(${(curX * depth * 34).toFixed(2)}px, ${(curY * depth * 24).toFixed(2)}px, 0)`;
      });
      parallaxRaf = requestAnimationFrame(tickParallax);
    };

    if (isFinePointer && !prefersReduced) {
      window.addEventListener("mousemove", onMove, { passive: true });
      parallaxRaf = requestAnimationFrame(tickParallax);
    }

    return () => {
      tl.kill();
      endLineSt.kill();
      cancelAnimationFrame(parallaxRaf);
      window.removeEventListener("mousemove", onMove);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <>
      {/* ATM Preloader (0 -> 100) */}
      <div
        ref={loaderRef}
        aria-hidden="true"
        className="fixed inset-0 z-[1100] bg-[#060607] text-[#F9F8FF] flex flex-col justify-between p-6 sm:p-12 select-none"
      >
        <div className="flex items-center justify-between text-xs font-mono tracking-[0.22em] uppercase text-[#A4A8B8]">
          <span>VALENTINO HOSE</span>
          <span>BANDUNG, ID</span>
        </div>
        <div className="flex items-end justify-between">
          <p className="text-xs sm:text-sm font-mono text-[#A4A8B8] max-w-xs hidden sm:block">
            FULL-STACK WEB SYSTEMS · DATA ANALYSIS &amp; SIMULATION
          </p>
          <span
            ref={counterRef}
            className="editorial-display text-[18vw] sm:text-[10vw] lg:text-[7vw] leading-none ml-auto"
          >
            0
          </span>
        </div>
      </div>

      {/* Main Hero Viewport */}
      <section
        id="hero-section"
        ref={sectionRef}
        className="relative w-full min-h-[100svh] flex flex-col justify-between overflow-hidden bg-bg pt-24 pb-8 sm:pb-10"
      >
        <LiquidEtherBackground />

        {/* Clean Unboxed Editorial Metadata Row (No pill background, no decorative icons) */}
        <div className="relative z-[15] max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-14 pt-2 sm:pt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[0.7rem] sm:text-xs font-semibold tracking-[0.18em] uppercase text-fg-muted">
            {t.hero.roleLabel}
          </p>

          <p className="hidden md:block font-mono text-xs tracking-[0.14em] uppercase text-fg-muted">
            {t.hero.locationLabel}
          </p>
        </div>

        {/* Centerpiece: Giant Editorial Name + Parallax Portrait */}
        <div className="relative z-[10] flex-1 flex flex-col items-center justify-center my-4 sm:my-0 px-4">
          <div
            data-depth="0.10"
            ref={headingRef}
            className="select-none pointer-events-none text-center flex flex-col items-center justify-center z-[5]"
          >
            <h1 className="editorial-display uppercase text-fg text-[15.5vw] sm:text-[13.5vw] lg:text-[11.8vw] leading-[0.86]">
              <SplitDisplayChars text={PROFILE.heroDisplayTop} />
            </h1>
            <div className="editorial-display uppercase text-accent text-[16.5vw] sm:text-[14.5vw] lg:text-[12.5vw] leading-[0.86] -mt-1 sm:-mt-2">
              <SplitDisplayChars text={PROFILE.heroDisplayBottom} />
            </div>
          </div>

          {/* Foreground Portrait Card */}
          <div
            data-depth="0.42"
            ref={portraitRef}
            className="relative sm:absolute z-[11] mt-5 sm:mt-0 w-[68vw] max-w-[270px] sm:w-[300px] lg:w-[335px] aspect-[3/4] rounded-[1.75rem] overflow-hidden border-2 border-bg-alt shadow-[0_24px_70px_rgba(0,22,236,0.14)] bg-bg-alt group"
          >
            <Image
              src={PROFILE.images.primaryPortrait}
              alt={PROFILE.name}
              fill
              priority
              sizes="(max-width: 640px) 70vw, 340px"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4 pt-12 text-white">
              <p className="text-[0.68rem] font-mono uppercase tracking-[0.14em] text-[#FFB04D]">
                BRICS 2026 Innovation Award
              </p>
              <p className="text-xs font-medium text-white/95 mt-0.5">
                {locale === "en"
                  ? "President of HMIF · Perfect 4.00 SGPA"
                  : "Ketua HMIF · IPS Sempurna 4.00"}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Hero Action Bar */}
        <div
          ref={bottomBarRef}
          className="relative z-[15] max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-14 flex flex-col sm:flex-row items-center justify-between gap-4 pt-2"
        >
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <a
              href="#projects-section"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("projects-section");
              }}
              className="inline-flex items-center justify-center rounded-full bg-fg text-bg hover:bg-accent hover:text-white px-7 py-3.5 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 shadow-md cursor-pointer"
            >
              <span>{t.hero.viewProjectsCta}</span>
            </a>
            <a
              href="#contact-section"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact-section");
              }}
              className="inline-flex items-center justify-center rounded-full border-[1.5px] border-fg/25 bg-bg-alt/85 backdrop-blur-md text-fg hover:border-accent hover:text-accent px-7 py-3.5 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-300 cursor-pointer"
            >
              <span>{t.hero.contactCta}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection("about-section")}
            className="text-xs font-mono uppercase tracking-[0.2em] text-fg-muted hover:text-accent transition-colors cursor-pointer"
          >
            {t.hero.scrollHint}
          </button>
        </div>

        <div
          ref={endLineRef}
          className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-accent via-accent to-warm z-[20]"
        />
      </section>
    </>
  );
}
