"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceStickySection from "@/components/ExperienceStickySection";
import ProjectsSection from "@/components/ProjectsSection";
import CredentialsSection from "@/components/CredentialsSection";
import HorizontalMarquee from "@/components/HorizontalMarquee";
import ContactSection from "@/components/ContactSection";
import SiteFooter from "@/components/SiteFooter";
import GradualBlur from "@/components/GradualBlur";

export default function HomePage() {
  const blurWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const blurEl = blurWrapRef.current;
    const footerEl = document.getElementById("main-footer");
    if (!blurEl || !footerEl) return;

    let footerVisible = false;

    const syncVisibility = () => {
      const pastHeroFold = window.scrollY >= 240;
      const shouldShow = pastHeroFold && !footerVisible;
      gsap.to(blurEl, { autoAlpha: shouldShow ? 1 : 0, duration: 0.28, overwrite: "auto" });
    };

    footerVisible = footerEl.getBoundingClientRect().top < window.innerHeight;
    gsap.set(blurEl, { autoAlpha: window.scrollY >= 240 && !footerVisible ? 1 : 0 });

    const st = ScrollTrigger.create({
      trigger: footerEl,
      start: "top bottom",
      end: "bottom top",
      onEnter: () => {
        footerVisible = true;
        syncVisibility();
      },
      onEnterBack: () => {
        footerVisible = true;
        syncVisibility();
      },
      onLeave: () => {
        footerVisible = false;
        syncVisibility();
      },
      onLeaveBack: () => {
        footerVisible = false;
        syncVisibility();
      },
    });

    window.addEventListener("scroll", syncVisibility, { passive: true });

    return () => {
      st.kill();
      window.removeEventListener("scroll", syncVisibility);
    };
  }, []);

  return (
    <SmoothScroll>
      <div className="relative min-h-screen w-full bg-bg text-fg">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ExperienceStickySection />
          <ProjectsSection />
          <CredentialsSection />
          <HorizontalMarquee />
          <ContactSection />
        </main>
        <SiteFooter />

        {/* Subtle Progressive Bottom Viewport Blur — hidden on Hero fold & Footer */}
        <div
          ref={blurWrapRef}
          aria-hidden="true"
          className="fixed inset-x-0 bottom-0 h-10 pointer-events-none z-[900]"
        >
          <GradualBlur height="2.25rem" strength={1.05} divCount={5} opacity={0.85} />
        </div>
      </div>
    </SmoothScroll>
  );
}
