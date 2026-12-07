"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { RotateCcw, Sparkles } from "lucide-react";
import { useState } from "react";
import { Lily } from "@/components/animations/Lily";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { content } from "@/data/content";

const TAPS_FOR_SECRET = 3;

/* Petals that drift up from the lily on each tap. */
function PetalBurst({ burst }: { burst: number }) {
  const reduce = useReducedMotion();
  if (reduce || burst === 0) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {Array.from({ length: 7 }, (_, i) => {
        const angle = (i / 7) * Math.PI * 2;
        return (
          <motion.span
            key={`${burst}-${i}`}
            className="absolute left-1/2 top-1/2 h-3 w-1.5 rounded-full bg-bone/80"
            initial={{ x: 0, y: 0, opacity: 0.9, rotate: (angle * 180) / Math.PI }}
            animate={{ x: Math.cos(angle) * 140, y: Math.sin(angle) * 140 - 60, opacity: 0, rotate: (angle * 180) / Math.PI + 90 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          />
        );
      })}
    </div>
  );
}

export function Ending({ onReplay }: { onReplay: () => void }) {
  const [taps, setTaps] = useState(0);
  const found = taps >= TAPS_FOR_SECRET;

  return (
    <section id="ending" className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-10 pt-24 text-center sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[38%] h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,228,223,0.08)_0%,rgba(49,93,173,0.12)_35%,rgba(197,31,58,0.08)_55%,transparent_70%)]" />

      <Reveal className="relative">
        <div className="relative mx-auto aspect-square w-48 sm:w-60">
          <PetalBurst burst={taps} />
          <Lily
            interactive
            label={found ? "Zambak" : `Zambak. ${content.secret.hint}.`}
            onActivate={() => setTaps((t) => t + 1)}
            className="h-full w-full"
          />
        </div>
        <p className="mt-4 text-[0.65rem] uppercase tracking-[0.3em] text-bone/30">
          {found ? "Gizli mesaj açıldı" : content.secret.hint}
          {!found && taps > 0 ? ` · ${TAPS_FOR_SECRET - taps} more` : ""}
        </p>
      </Reveal>

      <div aria-live="polite" className="relative w-full max-w-md">
        <AnimatePresence>
          {found ? (
            <motion.div
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-6 rounded-2xl border border-bone/10 bg-surface/70 px-6 py-5 backdrop-blur-md"
            >
              <Sparkles size={16} strokeWidth={1.5} className="mx-auto mb-3 text-crimson" aria-hidden="true" />
              <p className="font-editorial text-base italic leading-relaxed text-bone/85">{content.secret.message}</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <Reveal delay={0.15} className="relative mt-12 max-w-2xl">
        <p className="font-display text-[clamp(2rem,7vw,3.6rem)] font-light leading-[1.1] text-bone text-balance">{content.ending.message}</p>
      </Reveal>

      <Reveal delay={0.3} className="relative mt-8">
        <p className="text-[0.7rem] uppercase tracking-[0.3em] text-mist">Sevgiyle, arkadaşın</p>
        <p className="mt-2 font-display text-5xl italic text-bone">{content.ending.signature}</p>
      </Reveal>

      <Reveal delay={0.45} className="relative mt-12">
        <Button variant="primary" onClick={onReplay} icon={<RotateCcw size={15} strokeWidth={1.5} />}>
          {content.ending.replayLabel}
        </Button>
      </Reveal>

      <p className="relative mt-auto pt-16 text-[0.65rem] uppercase tracking-[0.3em] text-bone/25">Ela için hazırlandı</p>
    </section>
  );
}
