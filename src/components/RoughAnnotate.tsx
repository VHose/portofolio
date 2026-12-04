"use client";

import React, { useEffect, useRef } from "react";
import { annotate } from "rough-notation";

export type RoughType = "underline" | "box" | "circle" | "highlight" | "bracket";
export type RoughBracketSide = "left" | "right" | "top" | "bottom";

export interface RoughPhraseSpec {
  phrase: string;
  type: RoughType;
  color?: string;
  strokeWidth?: number;
  padding?: number | [number, number] | [number, number, number, number];
  brackets?: RoughBracketSide[];
  delayMs?: number;
}

interface RoughAnnotateProps {
  children: React.ReactNode;
  type?: RoughType;
  color?: string;
  strokeWidth?: number;
  padding?: number | [number, number] | [number, number, number, number];
  brackets?: RoughBracketSide[];
  multiline?: boolean;
  iterations?: number;
  animationDuration?: number;
  delayMs?: number;
  watchKey?: string;
  className?: string;
}

export default function RoughAnnotate({
  children,
  type = "underline",
  color = "#0016EC",
  strokeWidth = 2,
  padding,
  brackets,
  multiline,
  iterations = 2,
  animationDuration = 720,
  delayMs = 160,
  watchKey,
  className = "",
}: RoughAnnotateProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const hasEnteredRef = useRef(false);

  const resolvedMultiline = multiline ?? (type === "highlight" || type === "underline");
  const resolvedPadding =
    padding ??
    (type === "circle"
      ? [2, 6, 2, 6]
      : type === "box"
      ? [1, 4, 1, 4]
      : type === "highlight"
      ? [1, 3, 1, 3]
      : 3);

  useEffect(() => {
    const el = spanRef.current;
    if (!el || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const instance = annotate(el, {
      type,
      color,
      strokeWidth,
      padding: resolvedPadding,
      brackets,
      multiline: resolvedMultiline,
      iterations,
      animate: !prefersReduced,
      animationDuration,
    });

    let timer: ReturnType<typeof setTimeout> | null = null;

    const triggerShow = (wait: number) => {
      timer = setTimeout(() => {
        instance.show();
      }, wait);
    };

    if (hasEnteredRef.current) {
      triggerShow(90);
      return () => {
        if (timer) clearTimeout(timer);
        instance.remove();
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          hasEnteredRef.current = true;
          triggerShow(delayMs);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);

    return () => {
      if (timer) clearTimeout(timer);
      observer.disconnect();
      instance.remove();
    };
  }, [
    type,
    color,
    strokeWidth,
    resolvedPadding,
    brackets,
    resolvedMultiline,
    iterations,
    animationDuration,
    delayMs,
    watchKey,
  ]);

  const spacingClass =
    !resolvedMultiline && (type === "circle" || type === "box")
      ? "mx-1.5 inline-block"
      : "inline";

  return (
    <span ref={spanRef} className={`${spacingClass} ${className}`}>
      {children}
    </span>
  );
}

/**
 * Splits a string around matching RoughPhraseSpec targets (non-overlapping, left-to-right)
 * and wraps each matched phrase in <RoughAnnotate /> with staggered timing.
 */
export function AnnotatedText({
  text,
  specs,
  watchKey,
}: {
  text: string;
  specs?: RoughPhraseSpec[];
  watchKey?: string;
}) {
  if (!specs || specs.length === 0) {
    return <>{text}</>;
  }

  type MatchSegment =
    | { kind: "plain"; value: string }
    | { kind: "annotated"; value: string; spec: RoughPhraseSpec; order: number };

  let segments: MatchSegment[] = [{ kind: "plain", value: text }];
  let matchCounter = 0;

  for (const spec of specs) {
    if (!spec.phrase) continue;
    const nextSegments: MatchSegment[] = [];
    let matchedOnce = false;

    for (const seg of segments) {
      if (seg.kind !== "plain" || matchedOnce) {
        nextSegments.push(seg);
        continue;
      }

      const idx = seg.value.indexOf(spec.phrase);
      if (idx === -1) {
        nextSegments.push(seg);
        continue;
      }

      matchedOnce = true;
      if (idx > 0) {
        nextSegments.push({ kind: "plain", value: seg.value.slice(0, idx) });
      }
      nextSegments.push({
        kind: "annotated",
        value: spec.phrase,
        spec,
        order: matchCounter++,
      });
      const after = seg.value.slice(idx + spec.phrase.length);
      if (after.length > 0) {
        nextSegments.push({ kind: "plain", value: after });
      }
    }

    segments = nextSegments;
  }

  return (
    <>
      {segments.map((seg, i) => {
        if (seg.kind === "plain") {
          return <React.Fragment key={i}>{seg.value}</React.Fragment>;
        }
        const s = seg.spec;
        const isHighlight = s.type === "highlight";
        return (
          <RoughAnnotate
            key={`${watchKey || "lang"}-${i}-${seg.value}`}
            type={s.type}
            color={s.color || (isHighlight ? "#FFF099" : "#0016EC")}
            strokeWidth={s.strokeWidth ?? (s.type === "underline" ? 1.9 : 1.65)}
            padding={s.padding}
            brackets={s.brackets}
            delayMs={s.delayMs ?? 160 + seg.order * 180}
            watchKey={watchKey}
            className={isHighlight ? "text-fg font-medium" : "text-fg font-semibold"}
          >
            {seg.value}
          </RoughAnnotate>
        );
      })}
    </>
  );
}
