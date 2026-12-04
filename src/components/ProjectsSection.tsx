"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { PROJECTS, extractYouTubeId, type ProjectItem } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import { TechBadgePill } from "./TechBadgeIcon";
import LiftPintarVisualizer from "./LiftPintarVisualizer";
import ProjectDetailModal from "./ProjectDetailModal";
import RoughAnnotate from "./RoughAnnotate";

type FilterKey = "all" | "web" | "ai-data" | "mobile-graphics";

function LazyHoverVideo({
  videoSrc,
  previewStartSec,
  title,
  hasAudio,
  audioLabel,
  onOpenModal,
}: {
  videoSrc: string;
  previewStartSec?: number;
  title: string;
  hasAudio?: boolean;
  audioLabel: string;
  onOpenModal: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "120px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleLoadedMetadata = () => {
    const v = videoRef.current;
    if (!v || previewStartSec === undefined) return;
    if (v.currentTime < 1 && v.duration > previewStartSec) {
      v.currentTime = previewStartSec;
    }
  };

  const handleMouseEnter = () => {
    const v = videoRef.current;
    if (!v) return;
    v.play()
      .then(() => setIsPlaying(true))
      .catch(() => {});
  };

  const handleMouseLeave = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    setIsPlaying(false);
  };

  const resolvedVideoSrc =
    previewStartSec !== undefined ? `${videoSrc}#t=${previewStartSec}` : videoSrc;

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onOpenModal}
      className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#0A0D14] border border-theme-border group/video cursor-pointer shadow-md"
    >
      {inView && (
        <video
          ref={videoRef}
          src={resolvedVideoSrc}
          muted
          loop
          playsInline
          preload="metadata"
          onLoadedMetadata={handleLoadedMetadata}
          aria-label={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover/video:scale-[1.02]"
        />
      )}

      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent transition-opacity duration-300 flex items-end justify-between p-4 ${
          isPlaying ? "opacity-0 group-hover/video:opacity-100" : "opacity-100"
        }`}
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md text-white px-3.5 py-1.5 text-xs font-medium border border-white/15">
          <Play className="w-3.5 h-3.5 fill-warm text-warm group-hover/video:fill-white group-hover/video:text-white transition-colors" />
          <span>{isPlaying ? "Previewing" : "Hover / Click Demo"}</span>
        </span>

        {hasAudio && (
          <span className="hidden sm:inline-block font-mono text-[0.68rem] uppercase tracking-wider text-white/90 bg-black/65 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
            {audioLabel}
          </span>
        )}
      </div>
    </div>
  );
}

function YouTubeCardPreview({
  youtubeId,
  title,
  hasAudio,
  audioLabel,
  watchLabel,
  onOpenModal,
}: {
  youtubeId: string;
  title: string;
  hasAudio?: boolean;
  audioLabel: string;
  watchLabel: string;
  onOpenModal: () => void;
}) {
  return (
    <div
      onClick={onOpenModal}
      className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#0A0D14] border border-theme-border group/video cursor-pointer shadow-md"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
        alt={title}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 group-hover/video:scale-[1.03]"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent transition-opacity duration-300 flex items-end justify-between p-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md text-white px-3.5 py-1.5 text-xs font-medium border border-white/15 group-hover/video:bg-accent group-hover/video:border-accent transition-colors">
          <Play className="w-3.5 h-3.5 fill-warm text-warm group-hover/video:fill-white group-hover/video:text-white transition-colors" />
          <span>{watchLabel}</span>
        </span>

        {hasAudio && (
          <span className="hidden sm:inline-block font-mono text-[0.68rem] uppercase tracking-wider text-white/90 bg-black/65 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
            {audioLabel}
          </span>
        )}
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const { locale, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filterOptions: { key: FilterKey; label: string }[] = [
    { key: "all", label: t.projects.filters.all },
    { key: "web", label: t.projects.filters.web },
    { key: "ai-data", label: t.projects.filters.aiData },
    { key: "mobile-graphics", label: t.projects.filters.mobileGraphics },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterTag === activeFilter);

  return (
    <section
      id="projects-section"
      className="relative w-full py-24 sm:py-32 border-t border-theme-border bg-bg"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Editorial Section Header + Single Restrained RoughNotation Circle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b-[1.5px] border-theme-border">
          <div>
            <span className="editorial-eyebrow text-accent block mb-3">
              {t.projects.eyebrow}
            </span>
            <h2 className="editorial-display lowercase text-fg text-5xl sm:text-7xl lg:text-[5.5rem]">
              {t.projects.title}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-fg-muted max-w-md leading-relaxed">
            {t.projects.subtitleBefore}
            <RoughAnnotate
              type="circle"
              color="#FF8F00"
              strokeWidth={1.5}
              padding={[3, 6, 3, 6]}
              watchKey={locale}
              className="mx-1.5 inline-block text-fg font-medium"
            >
              {t.projects.subtitleAccent}
            </RoughAnnotate>
            {t.projects.subtitleAfter}
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-2.5 mt-8 mb-12">
          {filterOptions.map((opt) => {
            const active = activeFilter === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setActiveFilter(opt.key)}
                className={`rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-accent text-white shadow-sm"
                    : "bg-bg-alt text-fg-muted border border-theme-border hover:border-accent/50 hover:text-fg"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Spacious Editorial 9-Project Showcase List */}
        <div className="flex flex-col gap-10 sm:gap-14">
          {filteredProjects.map((project, idx) => {
            const reverseOnDesktop = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="rounded-3xl bg-bg-alt border border-theme-border p-5 sm:p-8 lg:p-10 shadow-[0_14px_40px_var(--color-card-shadow)] hover:border-accent/45 transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Media Column (7 cols): 16:9 Lazy Video or Interactive DFSA Visualizer */}
                  <div
                    className={`lg:col-span-7 ${
                      reverseOnDesktop ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    {(() => {
                      const youtubeId = extractYouTubeId(project.youtubeUrl);
                      if (youtubeId) {
                        return (
                          <YouTubeCardPreview
                            youtubeId={youtubeId}
                            title={project.title[locale]}
                            hasAudio={project.hasAudio}
                            audioLabel={t.projects.cardActions.audioIncluded}
                            watchLabel={t.projects.cardActions.watchDemo}
                            onOpenModal={() => setSelectedProject(project)}
                          />
                        );
                      }
                      if (project.mediaType === "video" && project.videoSrc) {
                        return (
                          <LazyHoverVideo
                            videoSrc={project.videoSrc}
                            previewStartSec={project.previewStartSec}
                            title={project.title[locale]}
                            hasAudio={project.hasAudio}
                            audioLabel={t.projects.cardActions.audioIncluded}
                            onOpenModal={() => setSelectedProject(project)}
                          />
                        );
                      }
                      return <LiftPintarVisualizer mode="compact" />;
                    })()}
                  </div>

                  {/* Content & Tech Stack Column (5 cols) */}
                  <div
                    className={`lg:col-span-5 flex flex-col justify-between gap-5 ${
                      reverseOnDesktop ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold tracking-[0.2em] text-accent">
                          PROJECT {project.index}
                        </span>
                        <span className="text-xs font-mono text-fg-subtle">
                          {project.category[locale]}
                        </span>
                      </div>

                      <h3
                        className="text-2xl sm:text-3xl font-bold text-fg leading-tight"
                        style={{ letterSpacing: "-0.03em" }}
                      >
                        {project.title[locale]}
                      </h3>

                      <p className="text-sm font-semibold text-accent">
                        {project.subtitle[locale]}
                      </p>

                      <p className="text-sm sm:text-[0.95rem] text-fg-muted leading-relaxed">
                        {project.summary[locale]}
                      </p>

                      {/* Clean Typographic Highlight Teaser (No Sparkles filler icons) */}
                      <ul className="pt-1 space-y-1.5 border-l-2 border-warm/75 pl-3.5">
                        {project.highlights[locale].slice(0, 2).map((hl, hIdx) => (
                          <li
                            key={hIdx}
                            className="text-xs text-fg-muted leading-relaxed"
                          >
                            {hl}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Official Tech Stack Logo Pills */}
                    <div className="pt-3 border-t border-theme-border/80">
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((badge) => (
                          <TechBadgePill key={badge.name} badge={badge} size="sm" />
                        ))}
                      </div>
                    </div>

                    {/* Card CTA Buttons */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center justify-center rounded-full bg-fg text-bg hover:bg-accent hover:text-white px-6 py-3 text-xs font-bold tracking-[0.14em] uppercase transition-colors cursor-pointer"
                      >
                        <span>
                          {project.mediaType === "interactive-dfsa"
                            ? t.projects.cardActions.exploreSimulator
                            : t.projects.cardActions.watchDemo}
                        </span>
                      </button>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-theme-border-strong bg-bg hover:border-accent hover:text-accent px-4 py-3 text-xs font-bold tracking-[0.12em] uppercase transition-colors"
                        >
                          <FaGithub className="w-4 h-4" />
                          <span>{t.projects.cardActions.sourceCode}</span>
                        </a>
                      ) : (
                        <span className="font-mono text-xs uppercase tracking-wider text-fg-subtle pl-1">
                          {t.projects.cardActions.privateAcademic}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
