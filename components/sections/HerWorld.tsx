"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { CharacterModal } from "@/components/ui/CharacterModal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorldArt } from "@/components/ui/WorldArt";
import { content } from "@/data/content";
import { worldInterests } from "@/data/world";
import type { WorldInterest } from "@/types";

const toneGlow: Record<WorldInterest["tone"], string> = {
  red: "group-hover:shadow-[0_30px_80px_-30px_rgba(197,31,58,0.7)]",
  blue: "group-hover:shadow-[0_30px_80px_-30px_rgba(49,93,173,0.8)]",
  mixed: "group-hover:shadow-[0_30px_80px_-30px_rgba(140,60,120,0.75)]",
  white: "group-hover:shadow-[0_30px_80px_-30px_rgba(232,228,223,0.35)]",
};

const toneLine: Record<WorldInterest["tone"], string> = {
  red: "from-crimson",
  blue: "from-azure",
  mixed: "from-crimson via-azure",
  white: "from-bone/80",
};

function WorldCard({ item, index }: { item: WorldInterest; index: number }) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 150, damping: 18 });
  const rotateY = useSpring(ry, { stiffness: 150, damping: 18 });

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  // Cards with a `detail` (currently only Arcane) open a detail screen on click.
  const detail = item.detail;
  const [open, setOpen] = useState(false);
  const [flash, setFlash] = useState(0);
  const openTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(openTimer.current), []);
  const openDetail = () => {
    if (open) return;
    setFlash((f) => f + 1);
    window.clearTimeout(openTimer.current);
    openTimer.current = window.setTimeout(() => setOpen(true), reduce ? 0 : 220);
  };
  const closeDetail = useCallback(() => setOpen(false), []);

  return (
    <Reveal as="li" delay={index * 0.1} className="[perspective:1200px]">
      <motion.article
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY }}
        className={`group relative h-full overflow-hidden rounded-[1.25rem] border border-bone/[0.08] bg-surface transition-[box-shadow,border-color] duration-700 hover:border-bone/20 ${toneGlow[item.tone]} ${detail ? "cursor-pointer" : ""}`}
      >
        {detail ? (
          <>
            {/* Full-card button: keeps the card's look while making it clickable and keyboard accessible. */}
            <motion.button
              type="button"
              onClick={openDetail}
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-label={`${item.title}: ${detail.title}`}
              whileTap={reduce ? undefined : { scale: 0.985 }}
              className="absolute inset-0 z-20"
              style={{ borderRadius: "1.25rem", outlineOffset: "-3px" }}
            />
            {/* Click flash: a brief red/blue light that leads into the detail screen. */}
            {flash > 0 && !reduce ? (
              <motion.div
                key={flash}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_30%_30%,rgba(197,31,58,0.55),transparent_60%),radial-gradient(circle_at_75%_70%,rgba(49,93,173,0.6),transparent_60%)] mix-blend-screen"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.9, times: [0, 0.3, 1], ease: "easeOut" }}
              />
            ) : null}
            {/* Small hint that this card opens something */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-bone/15 bg-ink/40 text-bone/60 backdrop-blur-sm transition-all duration-500 group-hover:border-bone/40 group-hover:text-bone"
            >
              <Sparkles size={14} strokeWidth={1.5} />
            </span>
          </>
        ) : null}
        <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[4/4.2]">
          <div className="h-full w-full transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
            <WorldArt kind={item.art} />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-surface/10 to-transparent" />
        </div>

        <div className="relative px-6 pb-7 pt-1">
          <div className={`mb-5 h-px w-10 bg-gradient-to-r ${toneLine[item.tone]} to-transparent transition-all duration-700 group-hover:w-20`} />
          <p className="mb-2 text-[0.65rem] uppercase tracking-[0.3em] text-mist">
            <span className="mr-2 font-editorial italic tracking-normal text-bone/40">0{index + 1}</span>
            {item.kicker}
          </p>
          <h3 className="font-display text-[2rem] font-light leading-tight text-bone">{item.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-bone/55">{item.description}</p>
        </div>
      </motion.article>
      {detail ? <CharacterModal detail={detail} open={open} onClose={closeDetail} /> : null}
    </Reveal>
  );
}

export function HerWorld() {
  return (
    <section id="world" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="I" eyebrow="Onun dünyası" title="Sevdiğin şeyler" intro={content.worldIntro} />
        <ul className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {worldInterests.map((item, i) => (
            <WorldCard key={item.id} item={item} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
