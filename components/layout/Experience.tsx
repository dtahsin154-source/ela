"use client";

import { AnimatePresence, MotionConfig } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { AmbientLights } from "@/components/animations/AmbientLights";
import { Ending } from "@/components/sections/Ending";
import { Hero } from "@/components/sections/Hero";
import { HerWorld } from "@/components/sections/HerWorld";
import { Intro } from "@/components/sections/Intro";
import { Letter } from "@/components/sections/Letter";
import { MusicSection } from "@/components/sections/MusicSection";
import { Grain } from "@/components/ui/Grain";
import { Navigation } from "./Navigation";

/** Top-level client shell: intro sequencing, replay, and page sections. */
export function Experience() {
  const [introDone, setIntroDone] = useState(false);
  const [run, setRun] = useState(0);

  const finishIntro = useCallback(() => setIntroDone(true), []);

  // Keep the page still while the intro plays.
  useEffect(() => {
    if (introDone) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [introDone]);

  const replay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setRun((r) => r + 1);
    setIntroDone(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AmbientLights />
      <Grain />

      <AnimatePresence>{!introDone ? <Intro key={`intro-${run}`} onDone={finishIntro} /> : null}</AnimatePresence>

      <Navigation visible={introDone} />

      <main key={run}>
        <Hero ready={introDone} />
        <HerWorld />
        <MusicSection />
        <Letter />
        <Ending onReplay={replay} />
      </main>
    </MotionConfig>
  );
}
