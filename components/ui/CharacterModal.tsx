"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { createPortal } from "react-dom";
import type { WorldDetail } from "@/types";

interface CharacterModalProps {
  detail: WorldDetail;
  open: boolean;
  onClose: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * Cinematic detail screen for a world card.
 * Closes with the close button, the Escape key, or a click on the dark backdrop.
 * Focus is trapped inside while open and returned to the card afterwards.
 */
export function CharacterModal({ detail, open, onClose }: CharacterModalProps) {
  const reduce = useReducedMotion();
  const titleId = useId();
  const descId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Escape to close, lock page scroll, restore focus to the opener.
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", onKey);
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 50);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      opener?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  // Keep Tab / Shift+Tab inside the dialog.
  const trapFocus = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !panelRef.current) return;
    const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          key="character-modal"
          className="fixed inset-0 z-[65] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.2 : 0.6, ease }}
        >
          {/* Dark backdrop with red / blue light. Clicking it closes the dialog. */}
          <div
            aria-hidden="true"
            data-testid="modal-backdrop"
            className="absolute inset-0 bg-ink/90 backdrop-blur-md"
            onClick={onClose}
          >
            <motion.div
              className="absolute -left-[20%] top-[10%] h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(circle,rgba(197,31,58,0.35)_0%,rgba(197,31,58,0)_60%)] blur-2xl"
              initial={reduce ? false : { opacity: 0, x: "-10%" }}
              animate={{ opacity: 1, x: "0%" }}
              transition={{ duration: 1.4, ease }}
            />
            <motion.div
              className="absolute -right-[20%] bottom-[5%] h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(circle,rgba(49,93,173,0.38)_0%,rgba(49,93,173,0)_60%)] blur-2xl"
              initial={reduce ? false : { opacity: 0, x: "10%" }}
              animate={{ opacity: 1, x: "0%" }}
              transition={{ duration: 1.4, ease }}
            />
          </div>

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descId}
            onKeyDown={trapFocus}
            className="relative flex max-h-[calc(100dvh-2rem)] w-full max-w-md flex-col overflow-y-auto overscroll-contain rounded-[1.5rem] border border-bone/[0.1] bg-surface/95 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] sm:max-h-[calc(100dvh-3rem)]"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 24, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12, filter: "blur(6px)" }}
            transition={{ duration: reduce ? 0.2 : 0.8, ease }}
          >
            {/* Thin red-to-blue light line along the top edge */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 z-10 h-px origin-left bg-gradient-to-r from-transparent via-crimson to-azure"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 0.2, ease }}
            />

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              title="Kapat (Esc)"
              className="absolute right-3 top-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-bone/15 bg-ink/60 text-bone/80 backdrop-blur-md transition-colors duration-300 hover:border-bone/40 hover:text-bone"
            >
              <X size={18} strokeWidth={1.5} />
            </button>

            <div className="px-6 pb-5 pr-16 pt-7 sm:px-8 sm:pt-8">
              <motion.p
                className="mb-3 text-[0.65rem] uppercase tracking-[0.3em] text-mist"
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25, ease }}
              >
                Arcane
              </motion.p>
              <motion.h2
                id={titleId}
                className="font-display text-[clamp(1.75rem,7vw,2.4rem)] font-light leading-[1.1] text-bone"
                initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.9, delay: 0.35, ease }}
              >
                {detail.title}
              </motion.h2>
            </div>

            {/* Cinematic image reveal: opens from a horizontal slit while settling from a slight zoom. */}
            <div className="relative mx-4 sm:mx-6">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[1.5rem] bg-[radial-gradient(ellipse_at_20%_30%,rgba(197,31,58,0.4),transparent_60%),radial-gradient(ellipse_at_85%_80%,rgba(49,93,173,0.45),transparent_60%)] blur-xl"
              />
              <motion.div
                className="relative h-[min(52dvh,520px)] min-h-[240px] overflow-hidden rounded-[1rem] bg-ink"
                initial={reduce ? { opacity: 0 } : { clipPath: "inset(48% 0% 48% 0% round 16px)", opacity: 0.4 }}
                animate={{ clipPath: "inset(0% 0% 0% 0% round 16px)", opacity: 1 }}
                transition={{ duration: reduce ? 0.2 : 1.3, delay: reduce ? 0 : 0.45, ease }}
              >
                <motion.div
                  className="absolute inset-0"
                  initial={reduce ? false : { scale: 1.18, filter: "blur(10px) brightness(0.6)" }}
                  animate={{ scale: 1, filter: "blur(0px) brightness(1)" }}
                  transition={{ duration: 1.8, delay: 0.45, ease }}
                >
                  <Image
                    src={detail.image}
                    alt={detail.imageAlt}
                    width={detail.imageWidth}
                    height={detail.imageHeight}
                    sizes="(max-width: 480px) 92vw, 420px"
                    className="h-full w-full object-cover object-[50%_18%]"
                    priority={false}
                  />
                </motion.div>
                {/* Light vignette and color grading */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(17,19,26,0.85)_0%,rgba(17,19,26,0)_35%),linear-gradient(110deg,rgba(197,31,58,0.18)_0%,transparent_40%,transparent_60%,rgba(49,93,173,0.2)_100%)]"
                />
                {/* One-time light sweep */}
                {!reduce ? (
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-[linear-gradient(100deg,transparent,rgba(232,228,223,0.16),transparent)]"
                    initial={{ x: "0%" }}
                    animate={{ x: "320%" }}
                    transition={{ duration: 1.6, delay: 1.3, ease: "easeInOut" }}
                  />
                ) : null}
              </motion.div>
            </div>

            <motion.p
              id={descId}
              className="px-6 pb-8 pt-6 font-editorial text-base italic leading-relaxed text-bone/85 sm:px-8 sm:text-lg"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: reduce ? 0 : 1.1, ease }}
            >
              {detail.message}
            </motion.p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
