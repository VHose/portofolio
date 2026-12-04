"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { extractYouTubeId, type ProjectItem } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import { TechBadgePill } from "./TechBadgeIcon";
import LiftPintarVisualizer from "./LiftPintarVisualizer";

export default function ProjectDetailModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const { locale, t } = useLanguage();
  const youtubeId = project ? extractYouTubeId(project.youtubeUrl) : null;

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      window.__lenis?.start();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[1200] bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 lg:p-10 overflow-y-auto"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title[locale]}
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 330, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-3xl bg-bg-alt border border-theme-border shadow-2xl"
          >
            {/* Sticky Modal Top Bar */}
            <div className="sticky top-0 z-30 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-bg-alt/92 backdrop-blur-xl border-b border-theme-border">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs font-bold tracking-[0.18em] text-accent">
                  PROJECT {project.index}
                </span>
                <span className="text-fg-subtle">·</span>
                <span className="text-xs font-mono uppercase tracking-wider text-fg-muted truncate">
                  {project.category[locale]}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.projects.modal.close}
                className="inline-flex items-center gap-1.5 rounded-full bg-bg border border-theme-border-strong px-3.5 py-1.5 text-xs font-semibold text-fg hover:bg-accent hover:text-white hover:border-accent transition-colors cursor-pointer"
              >
                <span>{t.projects.modal.close}</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-8 space-y-8">
              {/* Media Stage: YouTube Embed, Local Video Player, or Expanded Interactive DFSA Simulator */}
              {youtubeId ? (
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-theme-border shadow-lg">
                  <iframe
                    key={youtubeId}
                    src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0${
                      project.previewStartSec ? `&start=${project.previewStartSec}` : ""
                    }`}
                    title={project.title[locale]}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
              ) : project.mediaType === "video" && project.videoSrc ? (
                <div className="space-y-2">
                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-theme-border shadow-lg">
                    <video
                      key={project.videoSrc}
                      src={project.videoSrc}
                      controls
                      autoPlay
                      playsInline
                      loop={!project.hasAudio}
                      className="w-full h-full object-contain bg-black"
                    />
                  </div>
                  {project.hasAudio && (
                    <p className="text-xs font-mono text-accent px-1">
                      {t.projects.modal.unmuteHint}
                    </p>
                  )}
                </div>
              ) : (
                <LiftPintarVisualizer mode="expanded" />
              )}

              {/* Title + Subtitle + GitHub Action */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-theme-border">
                <div>
                  <h3
                    className="text-3xl sm:text-4xl font-bold text-fg"
                    style={{ letterSpacing: "-0.04em" }}
                  >
                    {project.title[locale]}
                  </h3>
                  <p className="text-base sm:text-lg text-accent font-medium mt-1">
                    {project.subtitle[locale]}
                  </p>
                </div>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-fg text-bg hover:bg-accent hover:text-white px-6 py-3.5 text-xs font-bold tracking-[0.15em] uppercase transition-colors shrink-0"
                  >
                    <FaGithub className="w-4 h-4" />
                    <span>{t.projects.modal.openGithub}</span>
                  </a>
                )}
              </div>

              {/* Overview & Engineering Highlights */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <h4 className="editorial-eyebrow text-fg-subtle mb-2.5">
                      {t.projects.modal.overview}
                    </h4>
                    <p className="text-base text-fg leading-relaxed">
                      {project.description[locale]}
                    </p>
                  </div>

                  <div>
                    <h4 className="editorial-eyebrow text-fg-subtle mb-3">
                      {t.projects.modal.keyHighlights}
                    </h4>
                    <ul className="space-y-2.5 border-l-2 border-accent/40 pl-4">
                      {project.highlights[locale].map((hl, idx) => (
                        <li
                          key={idx}
                          className="text-sm sm:text-[0.95rem] text-fg-muted leading-relaxed"
                        >
                          {hl}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Official Tech Stack Panel */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl bg-bg border border-theme-border p-5 sm:p-6">
                    <h4 className="editorial-eyebrow text-fg-subtle mb-4">
                      {t.projects.modal.techStack} ({project.techStack.length})
                    </h4>
                    <div className="flex flex-wrap gap-2.5">
                      {project.techStack.map((tech) => (
                        <TechBadgePill key={tech.name} badge={tech} size="md" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
