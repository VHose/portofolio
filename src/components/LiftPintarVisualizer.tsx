"use client";

import React, { useState } from "react";
import { LIFT_PINTAR_DFSA_DATA } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";

function parseSingleCabinState(code: string) {
  const clean = code.trim();
  const cabin = clean[0] || "A";
  const floor = parseInt(clean[1] || "1", 10) || 1;
  const door = clean[2] || "C";
  const motion = clean[3] || "I";
  const timer = clean[4] || "N";
  const bits = clean.split("_")[1] || "00000";
  return {
    cabin,
    floor,
    door,
    motion,
    timer,
    emergency: bits[0] === "1",
    brake: bits[1] === "1",
    mem: bits.slice(2, 5),
  };
}

export default function LiftPintarVisualizer({
  mode = "compact",
}: {
  mode?: "compact" | "expanded";
}) {
  const { locale, t } = useLanguage();
  const [selectedIdx, setSelectedIdx] = useState(0);

  const sample = LIFT_PINTAR_DFSA_DATA.sampleTransitions[selectedIdx];
  const [nextA, nextB] = sample.nextState.split(" - ");
  const cabinA = parseSingleCabinState(nextA || "A1CIN_00000");
  const cabinB = parseSingleCabinState(nextB || "B1CIN_00000");

  const renderShaft = (info: ReturnType<typeof parseSingleCabinState>) => {
    return (
      <div className="flex-1 rounded-xl bg-slate-950/90 border border-slate-800 p-3 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-1.5 text-[0.66rem] font-mono text-slate-400 mb-2">
          <span className="font-bold text-white shrink-0">LIFT {info.cabin}</span>
          <span
            className={`px-1.5 py-0.5 rounded text-[0.58rem] font-semibold whitespace-nowrap ${
              info.brake
                ? "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                : info.emergency
                ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                : info.motion !== "I"
                ? "bg-blue-500/20 text-blue-300 border border-blue-500/40"
                : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
            }`}
          >
            {info.brake
              ? "BRAKE LOCK"
              : info.emergency
              ? "EMERGENCY"
              : info.door === "O"
              ? "DOOR OPEN"
              : info.motion === "U"
              ? "MOVING UP ↑"
              : info.motion === "D"
              ? "MOVING DOWN ↓"
              : "IDLE"}
          </span>
        </div>

        <div className="space-y-1.5">
          {[3, 2, 1].map((fl) => {
            const isHere = info.floor === fl;
            const memActive = info.mem[fl - 1] === "1";
            return (
              <div
                key={fl}
                className={`h-7 rounded-lg px-2.5 flex items-center justify-between font-mono text-xs transition-all duration-300 ${
                  isHere
                    ? info.door === "O"
                      ? "bg-emerald-500/25 border border-emerald-400 text-emerald-200"
                      : info.brake
                      ? "bg-rose-500/25 border border-rose-400 text-rose-200"
                      : "bg-blue-600/35 border border-blue-400 text-white"
                    : "bg-slate-900/80 border border-slate-800/80 text-slate-500"
                }`}
              >
                <span>FL {fl}</span>
                <div className="flex items-center gap-1.5">
                  {memActive && (
                    <span className="px-1.5 py-0.2 rounded bg-[#FF8F00]/20 text-[#FFB04D] border border-[#FF8F00]/35 text-[0.6rem]">
                      MEM
                    </span>
                  )}
                  {isHere && <span className="text-[0.6rem]">●</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div
      className={`w-full rounded-2xl bg-[#0B0F1A] text-slate-100 border border-slate-800 overflow-hidden ${
        mode === "compact" ? "p-4 sm:p-5" : "p-5 sm:p-7 space-y-6"
      }`}
    >
      {/* Top Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800/90">
        <span className="text-[0.68rem] sm:text-xs font-mono uppercase tracking-wider text-blue-400 font-semibold">
          {t.projects.dfsa.badge}
        </span>
        <div className="flex items-center gap-2.5 text-[0.68rem] font-mono text-slate-400">
          <span>412 × 412 = 169,744 States</span>
          <span className="text-slate-600">·</span>
          <span>20 Inputs</span>
        </div>
      </div>

      {/* Main Simulator Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 mt-3.5 items-stretch">
        <div className="sm:col-span-6 flex gap-2.5">
          {renderShaft(cabinA)}
          {renderShaft(cabinB)}
        </div>

        <div className="sm:col-span-6 flex flex-col justify-between gap-3">
          <div className="grid grid-cols-2 gap-1.5">
            {LIFT_PINTAR_DFSA_DATA.sampleTransitions.map((tr, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={tr.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIdx(idx);
                  }}
                  className={`text-left px-2.5 py-1.5 rounded-lg font-mono text-[0.68rem] border transition-all cursor-pointer truncate ${
                    active
                      ? "bg-blue-600 text-white border-blue-400 shadow-md"
                      : "bg-slate-900/90 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700"
                  }`}
                >
                  0{idx + 1}. {tr.inputSymbol}
                </button>
              );
            })}
          </div>

          <div className="rounded-xl bg-slate-900/95 border border-slate-800 p-3 space-y-2">
            <div className="text-[0.7rem] font-semibold text-blue-300">
              {sample.scenario[locale]}
            </div>
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[0.68rem]">
              <span className="px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">
                {sample.currentState}
              </span>
              <span className="text-blue-400">→</span>
              <span className="px-2 py-0.5 rounded bg-blue-950/90 text-blue-200 border border-blue-700/60">
                {sample.nextState}
              </span>
            </div>
            <p className="text-[0.72rem] text-slate-400 leading-relaxed">
              {sample.explanation[locale]}
            </p>
          </div>
        </div>
      </div>

      {/* Distribution Bar: 37.19% Active vs 62.81% Safety-Locked Invariant */}
      <div className="mt-4 pt-3 border-t border-slate-800/80">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[0.68rem] font-mono mb-1.5">
          <span className="text-blue-300">
            {t.projects.dfsa.activeLabel}: 1,262,447
          </span>
          <span className="text-emerald-300">
            {t.projects.dfsa.invariantLabel}: 2,132,433
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden flex">
          <div style={{ width: "37.19%" }} className="bg-blue-500 h-full" />
          <div style={{ width: "62.81%" }} className="bg-emerald-500/80 h-full" />
        </div>
      </div>

      {/* Expanded Details (Rendered inside Project Detail Modal) */}
      {mode === "expanded" && (
        <div className="pt-4 border-t border-slate-800 space-y-6">
          <div>
            <h4 className="text-sm font-mono uppercase tracking-wider text-blue-300 mb-3">
              {t.projects.dfsa.stateVectorTitle}: <code className="text-white">A1CIN_00000</code>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {LIFT_PINTAR_DFSA_DATA.stateVectorSchema.map((seg) => (
                <div
                  key={seg.position}
                  className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400">{seg.position}</span>
                    <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold">
                      {seg.possibleValues}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-white mt-2">
                    {seg.field[locale]}
                  </div>
                  <p className="text-[0.72rem] text-slate-400 mt-1 leading-relaxed">
                    {seg.meaning[locale]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-mono uppercase tracking-wider text-emerald-300 mb-3">
              {t.projects.dfsa.sheetsLabel} ({LIFT_PINTAR_DFSA_DATA.workbookFileName} ·{" "}
              {LIFT_PINTAR_DFSA_DATA.uncompressedXmlSizeMb} MB XML)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {LIFT_PINTAR_DFSA_DATA.sheets.map((sh) => (
                <div
                  key={sh.name}
                  className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-white">
                      Sheet: {sh.name}
                    </span>
                    <span className="font-mono text-[0.68rem] text-emerald-400">
                      {sh.rows.toLocaleString()} × {sh.cols}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    {sh.role[locale]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {LIFT_PINTAR_DFSA_DATA.inputGroups.map((grp) => (
              <div
                key={grp.group.en}
                className="rounded-xl bg-slate-900/70 border border-slate-800/90 p-3"
              >
                <div className="text-xs font-semibold text-slate-200 mb-2">
                  {grp.group[locale]}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {grp.inputs.map((inp) => (
                    <span
                      key={inp}
                      className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 font-mono text-[0.68rem] text-slate-300"
                    >
                      {inp}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
