"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export interface LightboxImageState {
  src: string;
  caption: string;
}

export default function ImageLightboxModal({
  item,
  closeLabel,
  onClose,
}: {
  item: LightboxImageState | null;
  closeLabel: string;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!item) return;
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
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[1300] bg-black/82 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={item.caption}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-bg-alt rounded-2xl border border-theme-border overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-theme-border bg-bg-alt">
              <p className="text-xs sm:text-sm font-medium text-fg truncate">{item.caption}</p>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full border border-theme-border-strong bg-bg px-3.5 py-1.5 text-xs font-semibold text-fg hover:bg-accent hover:text-white hover:border-accent transition-colors cursor-pointer shrink-0"
              >
                <span>{closeLabel}</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="bg-[#0C0E14] flex items-center justify-center p-3 sm:p-6 max-h-[80vh]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.caption}
                className="max-h-[74vh] w-auto max-w-full object-contain rounded-lg"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
