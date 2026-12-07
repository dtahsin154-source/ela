"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Mail } from "lucide-react";
import { useState } from "react";
import { Lily } from "@/components/animations/Lily";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { content } from "@/data/content";

export function Letter() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const { greeting, body, sender } = content.letter;
  const bodyWords = body.split(" ").length;
  const signatureDelay = 0.5 + Math.max(0, bodyWords - 1) * 0.07 + 0.9;

  return (
    <section id="letter" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <SectionHeading index="III" eyebrow="Bir mektup" title="Sana birkaç güzel söz" align="center" />

        <Reveal>
          <div className="relative mx-auto">
            <div aria-hidden="true" className="absolute inset-x-10 -bottom-6 h-20 rounded-full bg-crimson/25 blur-3xl" />

            <AnimatePresence mode="wait" initial={false}>
              {!open ? (
                <motion.div
                  key="sealed"
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -20, rotateX: 25, filter: "blur(6px)" }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex min-h-[360px] flex-col items-center justify-center overflow-hidden rounded-[1.5rem] border border-bone/[0.1] bg-surface px-6 py-14 text-center sm:min-h-[420px]"
                >
                  {/* Envelope flap lines */}
                  <svg aria-hidden="true" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                    <path d="M0 0 L50 52 L100 0" fill="none" stroke="rgba(232,228,223,0.08)" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
                    <path d="M0 100 L38 44 M100 100 L62 44" fill="none" stroke="rgba(232,228,223,0.05)" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <div className="relative mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#d9334f,#8f1529_70%)] shadow-[0_10px_40px_-8px_rgba(197,31,58,0.7)]">
                    <Lily className="h-14 w-14 opacity-90" />
                  </div>
                  <p className="relative font-editorial text-lg italic text-bone/70">Ela'ya</p>
                  <p className="relative mt-1 text-xs uppercase tracking-[0.3em] text-mist">{sender}'dan</p>
                  <Button className="relative mt-10" onClick={() => setOpen(true)} icon={<Mail size={15} strokeWidth={1.5} />}>
                    Mektubu aç
                  </Button>
                </motion.div>
              ) : (
                <motion.article
                  key="open"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden rounded-[1.5rem] border border-bone/[0.12] bg-[linear-gradient(160deg,#16181f_0%,#101219_60%,#0d0f15_100%)] px-6 py-12 sm:px-14 sm:py-16"
                  aria-label={`${sender}'dan Ela'ya mektup`}
                >
                  <div aria-hidden="true" className="absolute -right-10 -top-10 h-44 w-44 opacity-[0.08]">
                    <Lily className="h-full w-full" />
                  </div>
                  <div aria-hidden="true" className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-crimson/60 to-transparent" />

                  <motion.p
                    className="font-editorial text-xl italic text-bone/70"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: reduce ? 0 : 0.2, duration: 0.8 }}
                  >
                    {greeting}
                  </motion.p>

                  <TextReveal
                    text={body}
                    play={open}
                    delay={0.5}
                    lang="tr"
                    className="mt-6 font-display text-[clamp(1.6rem,5.2vw,2.5rem)] font-light leading-[1.3] text-bone"
                  />

                  <motion.div
                    className="mt-12 flex items-center justify-end gap-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduce ? 0.1 : signatureDelay, duration: 0.9 }}
                  >
                    <span className="h-px w-12 bg-bone/25" aria-hidden="true" />
                    <p className="font-display text-4xl italic text-bone sm:text-5xl">{sender}</p>
                  </motion.div>
                </motion.article>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
