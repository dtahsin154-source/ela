"use client";

import { motion, useReducedMotion } from "framer-motion";

interface TextRevealProps {
  text: string;
  /** Start the reveal (e.g. when the letter is opened). */
  play: boolean;
  className?: string;
  delay?: number;
  stagger?: number;
  lang?: string;
}

/**
 * Word-by-word reveal. The full sentence is always present for screen readers;
 * the animated words are aria-hidden so the text is never altered or split for assistive tech.
 */
export function TextReveal({ text, play, className, delay = 0, stagger = 0.07, lang }: TextRevealProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  return (
    <p className={className} lang={lang}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className="inline-block"
              initial={{ opacity: 0, y: reduce ? 0 : "0.6em", filter: reduce ? "none" : "blur(8px)" }}
              animate={play ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
              transition={{
                duration: reduce ? 0.2 : 0.9,
                delay: reduce ? 0 : delay + i * stagger,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </p>
  );
}
