"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CERTIFICATIONS, EDUCATION } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";
import ImageLightboxModal, { type LightboxImageState } from "./ImageLightboxModal";

export default function CredentialsSection() {
  const { locale, t } = useLanguage();
  const [lightboxItem, setLightboxItem] = useState<LightboxImageState | null>(null);

  return (
    <section
      id="credentials-section"
      className="relative w-full py-24 sm:py-32 border-t border-theme-border bg-bg"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-14 space-y-24">
        {/* Part 1: Verified Certifications with Inline Certificate Previews */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b-[1.5px] border-theme-border mb-10">
            <div>
              <span className="editorial-eyebrow text-accent block mb-2.5">
                {t.credentials.certEyebrow}
              </span>
              <h2 className="editorial-display lowercase text-fg text-4xl sm:text-6xl">
                {t.credentials.certTitle}
              </h2>
            </div>
            <span className="font-mono text-xs text-fg-subtle uppercase tracking-widest">
              GOOGLE · CERTIPORT · COURSERA · AWS ACADEMY
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CERTIFICATIONS.map((cert, idx) => (
              <article
                key={cert.id}
                className="rounded-3xl bg-bg-alt border border-theme-border p-6 sm:p-7 flex flex-col justify-between gap-5 transition-colors duration-300 hover:border-accent/55 shadow-[0_10px_30px_var(--color-card-shadow)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                      {cert.issuer}
                    </span>
                    <span className="font-mono text-xs font-semibold text-warm">0{idx + 1}</span>
                  </div>

                  <h3
                    className="text-xl sm:text-2xl font-bold text-fg mt-2 leading-snug"
                    style={{ letterSpacing: "-0.025em" }}
                  >
                    {cert.title}
                  </h3>

                  <p className="text-xs font-mono text-fg-subtle mt-1.5">
                    {cert.issuedMeta[locale]}
                  </p>

                  <p className="text-sm text-fg-muted mt-2.5 leading-relaxed">
                    {cert.category[locale]}
                  </p>
                </div>

                {/* Inline Certificate Image Directly Below Related Credential */}
                {cert.imageSrc && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem({
                        src: cert.imageSrc!,
                        caption: `${cert.title} (${cert.issuer})`,
                      })
                    }
                    className="group relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-theme-border bg-surface hover:border-accent transition-colors cursor-pointer"
                  >
                    <Image
                      src={cert.imageSrc}
                      alt={cert.title}
                      fill
                      sizes="(max-width: 768px) 92vw, 540px"
                      className="object-contain p-2.5 transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </button>
                )}

                {(cert.imageSrc || cert.verifyUrl) && (
                  <div className="flex flex-wrap items-center gap-4 pt-1 border-t border-theme-border/70 text-xs font-mono">
                    {cert.imageSrc && (
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxItem({
                            src: cert.imageSrc!,
                            caption: `${cert.title} (${cert.issuer})`,
                          })
                        }
                        className="text-fg hover:text-accent font-semibold uppercase tracking-wider transition-colors cursor-pointer pt-2"
                      >
                        {t.credentials.previewCertificate} ↗
                      </button>
                    )}

                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:underline font-semibold uppercase tracking-wider pt-2"
                      >
                        {t.credentials.verifyCredential} ↗
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* Part 2: Academic Education (Clean Typography, No Pill Backgrounds or Decorative Icons) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b-[1.5px] border-theme-border mb-6">
            <div>
              <span className="editorial-eyebrow text-accent block mb-2.5">
                {t.credentials.eduEyebrow}
              </span>
              <h2 className="editorial-display lowercase text-fg text-4xl sm:text-6xl">
                {t.credentials.eduTitle}
              </h2>
            </div>
            <span className="font-mono text-xs text-fg-subtle uppercase tracking-widest">
              2021 - 2028
            </span>
          </div>

          <div className="divide-y-[1.5px] divide-theme-border border-b-[1.5px] border-theme-border">
            {EDUCATION.map((edu, idx) => (
              <div
                key={edu.id}
                className="py-8 sm:py-10 flex flex-col lg:flex-row lg:items-start justify-between gap-4"
              >
                <div className="flex items-start gap-4 sm:gap-6">
                  <span className="font-mono text-sm font-semibold text-warm pt-1.5">0{idx + 1}</span>
                  <div>
                    <h3
                      className="text-2xl sm:text-3xl font-bold text-fg"
                      style={{ letterSpacing: "-0.03em" }}
                    >
                      {edu.institution}
                    </h3>
                    <p className="text-base sm:text-lg font-medium text-accent mt-1">
                      {edu.degree[locale]}
                    </p>
                    <p className="text-sm text-fg-muted mt-2.5 max-w-3xl leading-relaxed">
                      {edu.highlight[locale]}
                    </p>
                  </div>
                </div>

                <span className="font-mono text-sm text-fg-subtle pl-9 lg:pl-0 lg:pt-2 shrink-0">
                  {edu.period}
                </span>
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
