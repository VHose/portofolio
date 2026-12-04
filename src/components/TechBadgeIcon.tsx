"use client";

import React from "react";
import {
  SiAlpinedotjs,
  SiCss,
  SiDart,
  SiExpress,
  SiFirebase,
  SiFlutter,
  SiGooglegemini,
  SiGooglemaps,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiLaravel,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiSentry,
  SiStreamlit,
  SiSupabase,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { FaFileExcel } from "react-icons/fa6";
import { Cpu, CreditCard, Network, QrCode } from "lucide-react";
import type { TechBadge, TechIconKey } from "@/data/projects";

const ICON_MAP: Record<TechIconKey, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  python: SiPython,
  streamlit: SiStreamlit,
  numpy: SiNumpy,
  pandas: SiPandas,
  php: SiPhp,
  laravel: SiLaravel,
  tailwindcss: SiTailwindcss,
  alpinejs: SiAlpinedotjs,
  vite: SiVite,
  postgresql: SiPostgresql,
  nodejs: SiNodedotjs,
  express: SiExpress,
  mongodb: SiMongodb,
  mongoose: SiMongoose,
  jwt: SiJsonwebtokens,
  typescript: SiTypescript,
  react: SiReact,
  mysql: SiMysql,
  scikitlearn: SiScikitlearn,
  tensorflow: SiTensorflow,
  googlegemini: SiGooglegemini,
  html5: SiHtml5,
  javascript: SiJavascript,
  css3: SiCss,
  nextjs: SiNextdotjs,
  flutter: SiFlutter,
  dart: SiDart,
  supabase: SiSupabase,
  firebase: SiFirebase,
  googlemaps: SiGooglemaps,
  sentry: SiSentry,
  excel: FaFileExcel,
  qrcode: QrCode,
  payment: CreditCard,
  algorithm: Network,
  automata: Cpu,
};

export function TechBadgePill({
  badge,
  size = "sm",
}: {
  badge: TechBadge;
  size?: "sm" | "md";
}) {
  const IconComp = ICON_MAP[badge.key] || Cpu;
  const darkNeutralKeys: TechIconKey[] = ["nextjs", "express", "qrcode"];
  const useCurrentColor = darkNeutralKeys.includes(badge.key);

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full bg-bg border border-theme-border-strong/70 text-fg font-medium transition-all duration-200 hover:border-accent/60 hover:-translate-y-0.5 ${
        size === "md" ? "px-3.5 py-1.5 text-xs sm:text-sm" : "px-3 py-1 text-xs"
      }`}
    >
      <IconComp
        className={size === "md" ? "w-4 h-4 shrink-0" : "w-3.5 h-3.5 shrink-0"}
        style={useCurrentColor ? undefined : { color: badge.color }}
      />
      <span>{badge.name}</span>
    </span>
  );
}
