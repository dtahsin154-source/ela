"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { Lily } from "@/components/animations/Lily";

/** Cinematic loading screen. Finishes on its own; a tap or key skips it. */
export function Intro({ onDone }: { onDone: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const duration = reduce ? 900 : 3600;

  useEffect(() => {
    const previousFocus = document.activeElement;
    dialogRef.current?.focus();
    const t = window.setTimeout(onDone, duration);
    const skip = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        e.preventDefault();
        dialogRef.current?.focus();
        return;
      }
      if (e.key === "Enter" || e.key === " " || e.key === "Escape") onDone();
    };
    window.addEventListener("keydown", skip);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", skip);
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    };
  }, [onDone, duration]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Ela'nın dünyası yükleniyor"
      tabIndex={-1}
      ref={dialogRef}
      className="fixed inset-0 z-[70] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-ink"
      onClick={onDone}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: reduce ? "none" : "blur(12px)", scale: reduce ? 1 : 1.04 }}
      transition={{ duration: reduce ? 0.3 : 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        aria-hidden="true"
        className="absolute h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle,rgba(197,31,58,0.35)_0%,rgba(49,93,173,0.18)_40%,rgba(8,9,13,0)_70%)] blur-2xl"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduce ? 0 : 3, ease: "easeOut" }}
      />

      <Lily draw delay={0.2} className="relative aspect-square w-40 sm:w-52" />

      <p className="relative mt-8 flex font-display text-5xl font-light tracking-[0.5em] text-bone sm:text-6xl">
        {"ELA".split("").map((l, i) => (
          <motion.span
            key={l}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: reduce ? 0.3 : 1.2, delay: reduce ? 0 : 1.4 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {l}
          </motion.span>
        ))}
      </p>

      <div className="relative mt-10 h-px w-32 overflow-hidden bg-bone/10" aria-hidden="true">
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-crimson via-bone to-azure"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: duration / 1000, ease: "easeInOut" }}
        />
      </div>

      <motion.p
        className="absolute bottom-10 text-[0.65rem] uppercase tracking-[0.3em] text-bone/35"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduce ? 0 : 1.8 }}
      >
        Atlamak için dokun
      </motion.p>
    </motion.div>
  );
}
