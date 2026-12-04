"use client";

import React, { memo, useMemo } from "react";

interface GradualBlurProps {
  height?: string;
  strength?: number;
  divCount?: number;
  opacity?: number;
}

function GradualBlurComponent({
  height = "5.5rem",
  strength = 2,
  divCount = 6,
  opacity = 0.9,
}: GradualBlurProps) {
  const layers = useMemo(() => {
    const items: React.ReactNode[] = [];
    const increment = 100 / divCount;

    for (let i = 1; i <= divCount; i++) {
      const p = i / divCount;
      const curved = p * p * (3 - 2 * p);
      const blurRem = 0.0625 * (curved * divCount + 1) * strength;

      const p1 = Math.round((increment * i - increment) * 10) / 10;
      const p2 = Math.round(increment * i * 10) / 10;
      const p3 = Math.round((increment * i + increment) * 10) / 10;
      const p4 = Math.round((increment * i + 2 * increment) * 10) / 10;

      let gradient = `transparent ${p1}%, black ${p2}%`;
      if (p3 <= 100) gradient += `, black ${p3}%`;
      if (p4 <= 100) gradient += `, transparent ${p4}%`;

      items.push(
        <div
          key={i}
          style={{
            position: "absolute",
            inset: 0,
            maskImage: `linear-gradient(to bottom, ${gradient})`,
            WebkitMaskImage: `linear-gradient(to bottom, ${gradient})`,
            backdropFilter: `blur(${blurRem.toFixed(3)}rem)`,
            WebkitBackdropFilter: `blur(${blurRem.toFixed(3)}rem)`,
            opacity,
          }}
        />
      );
    }
    return items;
  }, [divCount, opacity, strength]);

  return (
    <div
      className="gradual-blur"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height,
        width: "100%",
      }}
    >
      <div className="gradual-blur-inner">{layers}</div>
    </div>
  );
}

const GradualBlur = memo(GradualBlurComponent);
export default GradualBlur;
