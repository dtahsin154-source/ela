"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useRef } from "react";
import { Lily } from "@/components/animations/Lily";
import { Button } from "@/components/ui/Button";
import { content } from "@/data/content";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const lilyY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const lilyScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const show = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 24, filter: "blur(8px)" },
    animate: ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined,
    transition: { duration: reduce ? 0.3 : 1.3, delay: reduce ? 0 : delay, ease },
  });

  const enter = () => document.getElementById("world")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pb-16 pt-24 sm:px-8"
    >
      {/* Large atmospheric lily behind the title */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(115vw,720px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
        style={reduce ? undefined : { y: lilyY, scale: lilyScale }}
      >
        {ready ? <Lily delay={0.1} className="h-full w-full" /> : null}
      </motion.div>

      {/* Thin light lines */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-crimson/40 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={ready ? { scaleX: 1, opacity: 1 } : undefined}
        transition={{ duration: reduce ? 0 : 2.2, delay: 0.2, ease }}
      />

      <motion.div className="relative z-10 mx-auto max-w-3xl text-center" style={reduce ? undefined : { y: titleY, opacity: fade }}>
        <motion.p {...show(0.1)} className="mb-6 text-[0.7rem] uppercase tracking-[0.4em] text-bone/55">
          Sema'dan Ela'ya
        </motion.p>

        <motion.h1
          {...show(0.25)}
          className="font-display text-[clamp(6rem,30vw,15rem)] font-light leading-[0.8] tracking-[0.12em] text-bone [text-shadow:0_0_80px_rgba(197,31,58,0.25)]"
        >
          {content.name}
        </motion.h1>

        <motion.p
          {...show(0.55)}
          className="mt-8 font-editorial text-xl italic text-bone/85 sm:text-2xl"
        >
          {content.subtitle}
        </motion.p>

        <motion.p {...show(0.75)} className="mx-auto mt-6 max-w-md text-[0.95rem] leading-relaxed text-bone/55 sm:text-base">
          {content.welcome}
        </motion.p>

        <motion.div {...show(0.95)} className="mt-10">
          <Button onClick={enter} icon={<ArrowDown size={15} strokeWidth={1.5} />}>
            {content.enterLabel}
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 h-10 w-px -translate-x-1/2 overflow-hidden bg-bone/10"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 1.6 }}
      >
        <motion.span
          className="block h-1/2 w-full bg-bone/70"
          animate={reduce ? undefined : { y: ["-100%", "200%"] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
